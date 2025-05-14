import React, { useState } from 'react';
import { Avatar, Tooltip } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { ChevronDown, ChevronRight } from 'lucide-react';
import '../styles/Components/SlotDataRow.scss';

const SlotDataRow = ({ image, title, subtitle, extraData, actions = [], children }) => {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = !!children;

  const renderAvatar = () => {
    if (image === null) return null;
    return (
      <Avatar
        size={52}
        src={image || undefined}
        icon={!image && <UserOutlined />}
      />
    );
  };

  return (
    <div className="slot-data-row-wrapper">
      <div className="slot-data-row">
        {/* Expand icon if children exist */}
        {hasChildren && (
          <button className="slot-data-row__expand-btn" onClick={() => setExpanded(!expanded)}>
            {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </button>
        )}

        {/* Imagen */}
        {renderAvatar()}

        {/* Texto */}
        <div className="slot-data-row__info">
          <div className="slot-data-row__title">{title}</div>
          <div className="slot-data-row__subtitle">{subtitle}</div>
        </div>

        {/* Extra data */}
        <div className="slot-data-row__extra">{extraData}</div>

        {/* Acciones */}
        <div className="slot-data-row__actions">
          {actions.map((action, index) => (
            <Tooltip key={index} title={action.label} placement="top">
              <button onClick={action.onClick}>{action.icon}</button>
            </Tooltip>
          ))}
        </div>
      </div>

      {/* Subfila (expandible) */}
      {hasChildren && expanded && (
        <div className="slot-data-row__children">
          {children}
        </div>
      )}
    </div>
  );
};

export default SlotDataRow;
