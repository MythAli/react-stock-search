import styled from 'styled-components';

const SearchFormStyle = styled.form`
  width: 90%;
  text-align: center;
  margin: auto;

  label,
  input {
    display: block;
    margin: auto;
    margin-top: 1rem;
  }

  input {
    font-size: 1.5rem;
  }

  label {
    font-size: 2rem;
  }

  .error {
    color: red;
  }

  .search-status {
    margin-top: 6rem;
    color: var(--main-white);
    font-weight: 500;
  }

  ul {
    display: flex;
    justify-content: space-around;
    flex-wrap: wrap;
  }
`;

export default SearchFormStyle;
