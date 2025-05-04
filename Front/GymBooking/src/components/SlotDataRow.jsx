import React from 'react';
import { Avatar, Tooltip } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import '../styles/Components/SlotDataRow.scss';

const SlotDataRow = ({ image, title, subtitle, extraData, actions = [] }) => {
  return (
    <div className="slot-data-row">
      {/* Imagen */}
      <Avatar
        size={52}
        src={image}
        icon={!image && <UserOutlined />}
      />

      {/* Texto */}
      <div className="slot-data-row__info">
        <div className="slot-data-row__title">{title}</div>
        <div className="slot-data-row__subtitle">{subtitle}</div>
      </div>

      {/* Extra data */}
      <div className="slot-data-row__extra">
        {extraData}
      </div>

      {/* Acciones */}
      <div className="slot-data-row__actions">
        {actions.map((action, index) => (
          <Tooltip key={index} title={action.label} placement="top">
            <button onClick={action.onClick}>
              {action.icon}
            </button>
          </Tooltip>
        ))}
      </div>
    </div>
  );
};

export default SlotDataRow;
