import { useState } from 'react';
import { Tabs } from 'antd';
import SlotDataList from '../components/SlotDataList';
import DynamicForm from '../components/DynamicForm';

import Tables  from '../manager/Global';
import { userFormInputs, serviceFormInputs, tagsFormInputs } from '../data/adminForms';

import DataAdapter from '../manager/DataAdapter';

const formMap = {
  USERS: userFormInputs,
  SERVICES: serviceFormInputs,
  TAGS: tagsFormInputs,
};

const TabsRenderer = ({ tableId }) => {
  const formInputs = formMap[tableId] || [];
  const [refreshKey, setRefreshKey] = useState(0);
  const [activeTab, setActiveTab] = useState('1');
  const [editData, setEditData] = useState(null);

  const handleSubmit = async (data) => {
    console.log(data);
    await DataAdapter.insertItem(Tables[tableId].id, data);
    setRefreshKey(prev => prev + 1); 
    setEditData(null); 
    setActiveTab('1');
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
      filters={['name']}
      onDelete={handleDelete}
      onEdit={(item) => {
        console.log("DATA");
        console.log(item);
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
