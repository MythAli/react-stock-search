import styled from 'styled-components';

const HomePageStyle = styled.div`
  width: 100%;
  height: 100vh;
  min-height: 100vh;
  text-align: center;

  form {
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
      font-size: 3rem;
    }

    button {
      padding: 0.5rem 2rem;
      font-size: 3rem;
      font-weight: 500;
      color: var(--main-grey);
      outline: none;
      border: 1px solid var(--main-grey);
      background-color: var(--main-background-grey);
      border-radius: 0.4rem;
      cursor: pointer;
    }

    button:hover {
      background-color: #b1b1b1;
    }

    .error {
      color: red;
    }

    a {
      font-size: 2rem;
    }
  }
`;

export default HomePageStyle;
