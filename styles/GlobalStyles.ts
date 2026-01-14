import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    background: #f9fafb;
    font-family: 'Inter', system-ui, sans-serif;
    color: #0f172a;
    -webkit-font-smoothing: antialiased;
  }

  h1, h2, h3 {
    letter-spacing: -0.02em;
  }

  p {
    line-height: 1.6;
    color: #334155;
  }

  pre {
    background: #0f172a;
    color: #e5e7eb;
    padding: 16px;
    border-radius: 12px;
    overflow-x: auto;
    font-size: 14px;
  }
`;

export default GlobalStyle;
