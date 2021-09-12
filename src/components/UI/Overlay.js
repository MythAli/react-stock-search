import { Fragment } from 'react';
import ReactDOM from 'react-dom';
import styled from 'styled-components';

import LoadingSpinner from '../UI/LoadingSpinner';

const OverlayStyle = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  z-index: 20;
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
