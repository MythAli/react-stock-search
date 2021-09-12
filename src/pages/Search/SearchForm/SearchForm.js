import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

import Label from '../../../components/UI/Label';
import Input from '../../../components/UI/Input';
import FilterOptions from './FilterOptions';
import CompanyInfo from './CompanyInfo';
import { fetchCompanies } from '../../../axios/requests';
import SearchFormStyle from './SearchFormStyle';

const SearchForm = ({ onCompanySelect }) => {
  // Search data states:
  const [companyName, setCompanyName] = useState(null);
  const [filterBy, setFilterBy] = useState(null);
  const [filterValue, setFilterValue] = useState(null);
  // Recieved data states:
  const [companyList, setCompanyList] = useState([]);
  const [companiesNotFound, setCompaniesNotFound] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  // Search data state handlers:
  const setCompanyNameHandler = val => {
    setCompanyName(() => val.target.value);
  };

  const setFilterByHandler = val => {
    setFilterBy(() => val.target.value);
  };

  const setFilterValueHandler = val => {
    setFilterValue(() => val.target.value);
  };

  const key =
    useSelector(state => state.key.key) ||
    localStorage.getItem('alphaVantageKey');

  // Automatically applying search input, and displaying data:
  useEffect(() => {
    if (!companyName) {
      setCompanyList([]);
      setErrorMessage(null);
      return;
    }

    const timer = setTimeout(() => {
      setCompaniesNotFound(false);
      fetchCompanies(key, companyName)
        .then(data => {
          if (data.error) {
            throw new Error(data.error);
          }
          let companies = data.companies;
          if (companies) {
            setErrorMessage(null);

            // Applying filtering options:
            if (filterBy && filterValue) {
              companies = companies.filter(
                company => company[`${filterBy}`] === filterValue,
              );
            }
            setCompanyList(companies);
            if (!companies.length) setCompaniesNotFound(true);
          }
        })
        .catch(error => setErrorMessage(error.message));
    }, 500);

    // Clearing Timers:
    return () => {
      clearTimeout(timer);
    };
  }, [key, companyName, filterBy, filterValue]);

  return (
    <SearchFormStyle>
      <Label htmlFor='company-name'>
        Please enter a Name/Symbol for the company you are looking for
      </Label>
      <Input id='company-name' onChange={setCompanyNameHandler} />
      {errorMessage && <p className='error'>{errorMessage}</p>}
      <FilterOptions
        filterBy={filterBy}
        onFilterByChange={setFilterByHandler}
        onFilterValueChange={setFilterValueHandler}
      />

      {/* Data display test */}
      {companiesNotFound ? (
        <h1 className='search-status'>No Companies Found!</h1>
      ) : (
        <ul>
          {companyList.map(company => (
            <CompanyInfo
              key={company['1. symbol']}
              companyInfo={company}
              onClick={onCompanySelect}
            />
          ))}
        </ul>
      )}
    </SearchFormStyle>
  );
};

export default SearchForm;
