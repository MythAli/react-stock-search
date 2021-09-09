import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

import MainLabel from '../../UI/Labels/MainLabel';
import MainInput from '../../UI/Inputs/MainInput';
import MainErrorMessage from '../../UI/ErrorMessages/MainErrorMessage';
import FilterOptions from './FilterOptions';
import fetchData from '../../../axios/axios';
import FormStyle from './FormStyle';

const SearchForm = ({ className }) => {
  const [companyName, setCompanyName] = useState(null);
  const [optionType, setOptionType] = useState(null);
  const [optionValue, setOptionValue] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  const [companyList, setCompanyList] = useState(null);

  const key =
    useSelector(state => state.key.key) ||
    localStorage.getItem('alphaVantageKey');

  useEffect(() => {
    if (!companyName) {
      return;
    }

    // if (!key) ...

    const timer = setTimeout(() => {
      fetchData(key, companyName, optionType, optionValue).then(data => {
        setCompanyList(data);
      });
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [key, companyName, optionType, optionValue]);

  const setCompanyNameHandler = val => {
    setCompanyName(() => val.target.value);
  };

  const setOptionTypeHandler = val => {
    setOptionType(() => val.target.value);
  };

  const setOptionValueHandler = val => {
    setOptionValue(() => val.target.value);
  };

  return (
    <FormStyle className={className}>
      <MainLabel htmlFor='company-name'>
        Please enter a Name/Symbol for the company you are looking for
      </MainLabel>
      <MainInput id='company-name' onChange={setCompanyNameHandler} />
      {errorMessage && <MainErrorMessage>{errorMessage}</MainErrorMessage>}
      <FilterOptions
        optionType={optionType}
        onOptionTypeChange={setOptionTypeHandler}
        onOptionValueChange={setOptionValueHandler}
        className='filter-options'
      />

      {/* Data display test */}
      {companyList &&
        companyList.length !== 0 &&
        companyList.map(company => {
          const { name, type, region, timezone, currency, matchscore } =
            company;
          return (
            <div
              key={Math.random().toString()}
              style={{
                marginBottom: '2rem',
                borderBottom: '1px solid black',
              }}
            >
              <p
                style={{
                  fontSize: '2rem',
                }}
              >
                {name}
              </p>
              <p>{type}</p>
              <p>{region}</p>
              <p>{timezone}</p>
              <p>{currency}</p>
              <p>{matchscore}</p>
            </div>
          );
        })}
    </FormStyle>
  );
};

export default SearchForm;
