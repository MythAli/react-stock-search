import styled from 'styled-components';

const MainInput = styled.input.attrs(({ type }) => {
  return {
    type: type || 'text',
  };
})`
  font-size: 2rem;
  font-weight: 800;
  padding: 0.5rem 0;
  color: var(--main-grey);
  border-radius: 0.4rem;
  outline: none;
  border: 1px solid var(--main-grey);
  background-color: var(--main-background-grey);
`;

export default MainInput;
