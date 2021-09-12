import styled from 'styled-components';

const MainLoadingSpinner = styled.div`
  margin: auto;
  width: 20rem;
  height: 20rem;
  border-radius: 50%;
  border: 0.5rem solid teal;
  border-color: var(--main-grey) transparent var(--main-grey) transparent;
  animation: spinner 0.5s linear infinite;

  @keyframes spinner {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`;

export default MainLoadingSpinner;
