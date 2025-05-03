import React from 'react';
import { Pagination } from 'antd';
import PropTypes from 'prop-types';
import '../styles/Components/PaginationControl.scss';

const PaginationControl = ({ current, total, pageSize, onChange }) => {
  return (
    <div className="pagination-control">
      <Pagination
        current={current}
        total={total}
        pageSize={pageSize}
        showSizeChanger={false}
        onChange={onChange}
      />
    </div>
  );
};

PaginationControl.propTypes = {
  current: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
  pageSize: PropTypes.number,
  onChange: PropTypes.func.isRequired,
};

PaginationControl.defaultProps = {
  pageSize: 10,
};

export default PaginationControl;
