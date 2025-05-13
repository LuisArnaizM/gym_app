import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { useLocation } from 'react-router-dom';

import NameSearchFilter from './NameSearchFilter';
import PaginationControl from './PaginationControl';
import SlotDataRow from './SlotDataRow';
import '../styles/Components/SlotDataList.scss';

import Tables from '../manager/Global';
import DatabaseAPI from '../manager/DatabaseAPI';
import DataAdapter from '../manager/DataAdapter';


const SlotDataList = ({ id, filters = [], onDelete, onEdit}) => {
  const tableConfig = Tables[id];
  const [data, setData] = useState([]);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const location = useLocation(); 
  useEffect(() => {
    fetchData();
  }, [page, query, location.pathname]);

  const fetchData = async () => {
    let res = null;
    if(tableConfig.id == "users" || tableConfig.id == "services")
      res = await DatabaseAPI.getAllFilter(tableConfig.id, query, page, 10);
    else
      res = await DatabaseAPI.getAll(tableConfig.id);

    let dataAPI = res.data;
    if(tableConfig.id == "users" || tableConfig.id == "services")
        dataAPI = res.data.results;

    console.log(res);
    if (res.success) {
      const adapted = DataAdapter.toSlotData(tableConfig, dataAPI, handleAction);
      setData(adapted);
      setTotal(adapted.length); 
    }
    else{
      setData([]);
      setTotal(0);
    }
  };

  const handleAction = (typeAction, idItem, nameItem, item, tableId) => {
    console.log(typeAction, idItem, nameItem, item, tableId);
    if (typeAction === 'edit') onEdit(item);
    if (typeAction === 'delete') onDelete(tableId, idItem, nameItem);
  };

  const handleSearch = (value) => {
    console.log("Buscando...");
    setQuery(value);
    setPage(1);
  };

  useEffect(() => {
    fetchData();
  }, [page, query]);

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
        {filters.includes('name') && (
          <NameSearchFilter onSearch={handleSearch} placeholder="Buscar por nombre" />
        )}
        {/* Puedes agregar más filtros aquí si los implementas */}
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
  id: PropTypes.string.isRequired, // debe ser una clave de Tables, como 'USERS'
  filters: PropTypes.array, // ['name', 'date', ...]
};

export default SlotDataList;
