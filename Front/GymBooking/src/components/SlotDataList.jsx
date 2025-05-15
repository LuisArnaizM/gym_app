import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { useLocation } from 'react-router-dom';

import PaginationControl from './PaginationControl';
import SlotDataRow from './SlotDataRow';
import '../styles/Components/SlotDataList.scss';

import Tables from '../manager/Global';
import DatabaseAPI from '../manager/DatabaseAPI';
import DataAdapter from '../manager/DataAdapter';


const SlotDataList = ({ id, onDelete, onEdit, onAdd}) => {
  const tableConfig = Tables[id];
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const location = useLocation(); 
  useEffect(() => {
    fetchData();
  }, [page, location.pathname]);

  useEffect(() => {
    setPage(1);
  }, [id]);


  const fetchData = async () => {
    let res = await DatabaseAPI.getAllFilter(tableConfig.id, page, 10);
    if (res.success) {
      const { adaptedData, total } = DataAdapter.toSlotData(tableConfig, res.data.results, handleAction, res.data.total);
      setData(adaptedData);
      setTotal(total);
    }
    else{
      setData([]);
      setTotal(0);
    }
  };

  const handleAction = (typeAction, idItem, nameItem, item, tableId) => {
    if (typeAction === 'edit') onEdit(item);
    if (typeAction === 'delete') onDelete(tableId, idItem, nameItem);
    if (typeAction === 'add') onAdd(tableId, nameItem, item);
  };


  useEffect(() => {
    fetchData();
  }, [page]);

  return (
    <div>
      {/* Filtros dinámicos */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'end',
          alignItems: 'end',
          gap: '0.5rem',
          marginBottom: '1rem',
        }}
      >
      </div>

      <div className="slot-data-list">
        {data.length === 0 ? (
          <div className="slot-data-list__empty">No hay elementos para mostrar.</div>
        ) : (
          data.map((item, index) => (
            <SlotDataRow
              key={index}
              image={item.image}
              title={item.title}
              subtitle={item.subtitle}
              extraData={item.extraData}
              actions={item.actions}
            >
              {item.children && item.children.length > 0 && (
                <div className="slot-data-row__children-wrapper">
                  {item.children}
                </div>
              )}
            </SlotDataRow>
          ))          
        )}
      </div>

      <PaginationControl
        current={page}
        total={total}
        pageSize={10}
        onChange={(newPage) => setPage(newPage)}
      />
    </div>
  );
};

SlotDataList.propTypes = {
  id: PropTypes.string.isRequired, 
};

export default SlotDataList;
