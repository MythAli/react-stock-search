import styled from 'styled-components';

import SearchForm from '../../components/Search/SearchForm/Form';

const SearchPageStyle = styled.div`
  .search-form {
    margin: auto;
  }
`;

const SearchPage = () => {
  return (
    <SearchPageStyle>
      <SearchForm className='search-form' />
    </SearchPageStyle>
  );
};

export default SearchPage;
