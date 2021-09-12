import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: inherit;
  }

  html,
  body {
    box-sizing: border-box;
    padding: 0;
    margin: 0;
    font-family: arial;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  code {
    font-family: source-code-pro, Menlo, Monaco, Consolas, 'Courier New',
      monospace;
  }

  :root {
    --main-title-text: #333;
    --main-grey: #333;
    --main-background-grey: #eeeeee;
  }
`;

export default GlobalStyle;
