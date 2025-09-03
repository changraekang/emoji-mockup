import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }
  body {
    margin: 0;
    background: #FFE94D;
    color: #111;
    font-family: 'Comic Sans MS', 'Comic Sans', cursive;
  }
  button {
    font-family: inherit;
    border-radius: 12px;
  }
`;

export default GlobalStyle;
