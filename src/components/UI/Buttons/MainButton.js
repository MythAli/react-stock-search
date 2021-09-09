import styled from 'styled-components';

const MainButton = styled.button.attrs(({ type }) => {
  return {
    type: type || 'button',
  };
})`
  padding: 0.5rem 2rem;
  font-size: 2rem;
  font-weight: 500;
  color: var(--main-grey);
  outline: none;
  border: 1px solid var(--main-grey);
  background-color: var(--main-background-grey);
  border-radius: 0.4rem;
  cursor: pointer;

  &:hover {
    background-color: #b1b1b1;
  }
`;

export default MainButton;
