import React from 'react';
import { DatePicker } from 'antd';
import PropTypes from 'prop-types';
import '../styles/Components/DateRangeFilter.scss'

const { RangePicker } = DatePicker;

const DateRangeFilter = ({ onChange, value, label = "Filtrar por fechas" }) => {
  return (
    <div className="date-range-filter">
      {label && <span className="date-range-filter__label">{label}</span>}
      <RangePicker
        value={value}
        onChange={onChange}
        format="DD/MM/YYYY"
        allowClear
      />
    </div>
  );
};

DateRangeFilter.propTypes = {
  onChange: PropTypes.func.isRequired,
  value: PropTypes.array,
  label: PropTypes.string,
};

export default DateRangeFilter;
