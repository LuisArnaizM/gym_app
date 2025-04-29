import React from 'react';
import { Input } from 'antd';
import PropTypes from 'prop-types';
import '../styles/Components/NameSearchFilter.scss'

const { Search } = Input;

const NameSearchFilter = ({ onSearch, placeholder = "Buscar por nombre" }) => {
  return (
    <div className="name-search-filter">
      <Search
        placeholder={placeholder}
        allowClear
        onSearch={onSearch}
        style={{ width: 250 }}
      />
    </div>
  );
};

NameSearchFilter.propTypes = {
  onSearch: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
};

export default NameSearchFilter;
