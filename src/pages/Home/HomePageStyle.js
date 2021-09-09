import styled from 'styled-components';

const HomePageStyle = styled.div`
  width: 100%;
  height: 100vh;
  min-height: 100vh;
  text-align: center;

  .api-key__form {
    width: 30%;
    margin: auto;
    position: relative;
    top: 30%;

    label,
    input,
    button {
      display: block;
      margin: auto;
      margin-bottom: 1rem;
    }
  }
`;

export default HomePageStyle;
