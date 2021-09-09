import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

import MainLabel from '../../UI/MainLabel';
import MainInput from '../../UI/MainInput';
import MainErrorMessage from '../../UI/MainErrorMessage';
import FilterOptions from './FilterOptions';
import { fetchCompanies } from '../../../axios/axios';
import FormStyle from './FormStyle';

const SearchForm = () => {
  const [companyName, setCompanyName] = useState(null);
  const [optionType, setOptionType] = useState(null);
  const [optionValue, setOptionValue] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  const [companyList, setCompanyList] = useState([]);

  const setCompanyNameHandler = val => {
    setCompanyName(() => val.target.value);
  };

  const setOptionTypeHandler = val => {
    setOptionType(() => val.target.value);
  };

  const setOptionValueHandler = val => {
    setOptionValue(() => val.target.value);
  };

  const key =
    useSelector(state => state.key.key) ||
    localStorage.getItem('alphaVantageKey');

  useEffect(() => {
    if (!companyName) {
      return;
    }

    // if (!key) ...

    const timer = setTimeout(() => {
      fetchCompanies(key, companyName, optionType, optionValue)
        .then(data => {
          if (data.error) throw new Error(data.error);
          if (data.companies) setCompanyList(data.companies);
        })
        .catch(error => setErrorMessage(error.message));
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [key, companyName, optionType, optionValue]);

  return (
    <FormStyle>
      <MainLabel htmlFor='company-name'>
        Please enter a Name/Symbol for the company you are looking for
      </MainLabel>
      <MainInput id='company-name' onChange={setCompanyNameHandler} />
      {errorMessage && <MainErrorMessage>{errorMessage}</MainErrorMessage>}
      <FilterOptions
        optionType={optionType}
        onOptionTypeChange={setOptionTypeHandler}
        onOptionValueChange={setOptionValueHandler}
      />

      {/* Data display test */}
      {companyList && companyList.length === 0 ? (
        <p>No Companies Found!</p>
      ) : (
        <ul>
          {companyList.map(company => {
            const name = company['2. name'];
            return (
              <li className='company' key={name}>
                {name}
              </li>
            );
          })}
        </ul>
      )}
    </FormStyle>
  );
};

export default SearchForm;
