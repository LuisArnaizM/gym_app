import React from 'react';
import SlotDataRow from './SlotDataRow';
import PropTypes from 'prop-types';
import '../styles/Components/SlotDataList.scss';

const SlotDataList = ({ data }) => {
  return (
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
          />
        ))
      )}
    </div>
  );
};

SlotDataList.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      image: PropTypes.string,
      title: PropTypes.string,
      subtitle: PropTypes.string,
      extraData: PropTypes.node,
      actions: PropTypes.arrayOf(
        PropTypes.shape({
          icon: PropTypes.node,
          label: PropTypes.string,
          onClick: PropTypes.func,
        })
      ),
    })
  ).isRequired,
};

export default SlotDataList;
