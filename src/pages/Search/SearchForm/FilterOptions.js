import { Fragment } from 'react';
import styled from 'styled-components';

import Input from '../../../components/UI/Input';
import Label from '../../../components/UI/Label';

const filteringOptions = [
  { value: null, label: 'None' },
  { value: '3. type', label: 'Type' },
  { value: '4. region', label: 'Region' },
  { value: '7. timezone', label: 'Time zone' },
  { value: '8. currency', label: 'Currency' },
  { value: '9. matchScore', label: 'Match score' },
];

const MainFilterOptionsStyle = styled.div`
  select {
    font-size: 1.5rem;
    font-weight: 500;
    padding: 0.5rem 0;
    color: var(--main-grey);
    border-radius: 0.4rem;
    outline: none;
    border: 1px solid var(--main-grey);
    background-color: var(--main-background-grey);
  }
`;

const FilterOptions = ({ filterBy, onFilterByChange, onFilterValueChange }) => {
  return (
    <MainFilterOptionsStyle>
      <Label htmlFor='select-filter-option'>Filter Options</Label>
      <select
        id='select-filter-option'
        name='select-filter-option'
        onChange={onFilterByChange}
      >
        {filteringOptions.map(({ value, label }) => {
          return (
            <option key={value} value={value}>
              {label}
            </option>
          );
        })}
      </select>
      {filterBy && (
        <Fragment>
          <Label>
            {filteringOptions.find(({ value }) => value === filterBy).label}
          </Label>
          <Input onChange={onFilterValueChange} />
        </Fragment>
      )}
    </MainFilterOptionsStyle>
  );
};

export default FilterOptions;
