import { Fragment } from 'react';

import MainInput from '../../UI/MainInput';
import MainLabel from '../../UI/MainLabel';
import MainSelect from '../../UI/MainSelect';

const filteringOptions = [
  { value: null, label: 'None' },
  { value: 'type', label: 'Type' },
  { value: 'region', label: 'Region' },
  { value: 'timezone', label: 'Time zone' },
  { value: 'currency', label: 'Currency' },
  { value: 'matchScore', label: 'Match score' },
];

const FilterOptions = ({
  optionType,
  onOptionTypeChange,
  onOptionValueChange,
}) => {
  return (
    <div>
      <MainLabel htmlFor='select-filter-option'>Filter Options</MainLabel>
      <MainSelect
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
      </MainSelect>
      {optionType && (
        <Fragment>
          <MainLabel>
            {filteringOptions.find(({ value }) => value === optionType).label}
          </MainLabel>
          <MainInput onChange={onOptionValueChange} />
        </Fragment>
      )}
    </div>
  );
};

export default FilterOptions;
