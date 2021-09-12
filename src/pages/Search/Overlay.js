import { Fragment } from 'react';
import ReactDOM from 'react-dom';
import styled from 'styled-components';

const LoadingSpinner = styled.div`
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

const OverlayStyle = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  z-index: 1;
  background-color: rgba(0, 0, 0, 0.5);
`;

const portalElement = document.getElementById('overlays');

const Overlay = () => {
  return (
    <Fragment>
      {ReactDOM.createPortal(
        <OverlayStyle>
          <LoadingSpinner />
        </OverlayStyle>,
        portalElement,
      )}
    </Fragment>
  );
};

export default Overlay;
