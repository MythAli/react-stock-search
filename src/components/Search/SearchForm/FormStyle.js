import styled from 'styled-components';

const FormStyle = styled.form`
  width: 50%;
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

  .company {
    display: block;
    margin: 2rem auto;
    padding: 0.5rem;
    font-size: 1.5rem;
    border: 3px solid black;
    border-radius: 0.5rem;
    cursor: pointer;
  }
`;

export default FormStyle;
