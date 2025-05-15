import { useState, useEffect } from 'react';
import { Tabs } from 'antd';
import SlotDataList from '../components/SlotDataList';
import DynamicForm from '../components/DynamicForm';

import Tables  from '../manager/Global';
import { userFormInputs, serviceFormInputs, appointmentFormInputs } from '../data/adminForms';

import DataAdapter from '../manager/DataAdapter';
import DatabaseAPI from '../manager/DatabaseAPI';


const formMap = {
  USERS: userFormInputs,
  SERVICES: serviceFormInputs,
  APPOINTMENTS: appointmentFormInputs,
};

const TabsRenderer = ({ tableId }) => {
  const [formInputs, setFormInputs] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);
  const [activeTab, setActiveTab] = useState('1');
  const [editData, setEditData] = useState(null);

  useEffect(() => {
    const loadInputs = async () => {
      let inputs = formMap[tableId] || [];

      const updatedInputs = await Promise.all(inputs.map(async (field) => {
        if (field.name === 'service_id') {
          const res = await DatabaseAPI.getAll(Tables.SERVICES.id);
          if (res.success) {
            console.log(res.data);
            field.options = res.data.results.map(service => ({
              value: service.id,
              label: service.name,
              _fullData: service, 
            }));
          }
        }

        if (field.name === 'user_id') {
          const res = await DatabaseAPI.getAll(Tables.USERS.id);
          if (res.success) {
            field.options = res.data.results.map(user => ({
              value: user.id,
              label: user.name+" - "+user.email
            }));
          }
        }

        return field;
      }));

      setFormInputs(updatedInputs);
    };

    loadInputs();
  }, [tableId]);

  const handleSubmit = async (data) => {
    const isEditing = editData; 
    const recordId = editData?.id;
    console.log(editData);
    console.log(isEditing);
    console.log(recordId);

    if (isEditing) {
      await DataAdapter.openUpdateConfirm(
        Tables[tableId].id, 
        recordId,           
        data,           
        () => {
          setRefreshKey(prev => prev + 1);
          setEditData(null);
          setActiveTab('1');
        }
      );
    } else {
      await DataAdapter.insertItem(Tables[tableId].id, data);
      setRefreshKey(prev => prev + 1);
      setEditData(null);
      setActiveTab('1');
    }
  };
  

  const refreshItems = () => {
    setRefreshKey(prev => prev + 1); 
  };

  const handleDelete = async (tableId, id, name) => {
    await DataAdapter.openDeleteConfirm(tableId, id, name, refreshItems);
  };


  const items = [
    {
      key: '1',
      label: 'Lista',
      children: <SlotDataList 
      key={refreshKey}
      id={tableId}
      onDelete={handleDelete}
      onEdit={(item) => {
        setEditData(item);
        setActiveTab('2');
      }}
    />
    ,
    },
    {
      key: '2',
      label: 'Crear',
      children: (
        <DynamicForm
          key={editData ? editData.id || 'edit' : 'new'} 
          inputs={formInputs}
          onSubmit={handleSubmit} 
          initialValues={editData}
        />
      ),
    },
  ];
  

  return <Tabs
    activeKey={activeTab}
    onChange={(key) => {
      setActiveTab(key);
      if (key === '1') {
        setEditData(null); 
      }
    }}
    
    items={items}
  />;
};

export default TabsRenderer;
