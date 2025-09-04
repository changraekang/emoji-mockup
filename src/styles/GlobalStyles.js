import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  @font-face {
    font-family: 'OngleebDaisy';
    src: url('https://cdn.jsdelivr.net/gh/projectnoonnu/2508-2@1.0/Ownglyph_daisy-Rg.woff2') format('woff2');
    font-weight: normal;
    font-style: normal;
  }

  *, *::before, *::after {
    box-sizing: border-box;
  }
  body {
    margin: 0;
    background: #FFE94D;
    color: #111;
    font-family: 'OngleebDaisy', 'Comic Sans MS', 'Comic Sans', cursive;
  }
  button {
    font-family: inherit;
    border-radius: 12px;
  }
`;

export default GlobalStyle;
