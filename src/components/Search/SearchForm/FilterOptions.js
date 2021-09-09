import { Fragment } from 'react';
import styled from 'styled-components';

import MainInput from '../../UI/Inputs/MainInput';
import MainLabel from '../../UI/Labels/MainLabel';

const FilterOptionsStyle = styled.div``;

const filteringOptions = [
  { value: null, label: 'None' },
  { value: 'type', label: 'Type' },
  { value: 'region', label: 'Region' },
  { value: 'timezone', label: 'Time zone' },
  { value: 'currency', label: 'Currency' },
  { value: 'matchScore', label: 'Match score' },
];

const FilterOptions = ({
  className,
  optionType,
  onOptionTypeChange,
  onOptionValueChange,
}) => {
  return (
    <FilterOptionsStyle className={className}>
      <MainLabel htmlFor='select-filter-option'>Filter Options</MainLabel>
      <select
        id='select-filter-option'
        name='select-filter-option'
        onChange={onOptionTypeChange}
      >
        {filteringOptions.map(({ value, label }) => {
          return (
            <option key={value} value={value}>
              {label}
            </option>
          );
        })}
      </select>
      {optionType && (
        <Fragment>
          <MainLabel>
            {filteringOptions.find(({ value }) => value === optionType).label}
          </MainLabel>
          <MainInput onChange={onOptionValueChange} />
        </Fragment>
      )}
    </FilterOptionsStyle>
  );
};

export default FilterOptions;
