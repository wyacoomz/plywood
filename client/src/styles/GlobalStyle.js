import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  :root {
    --primary-color: #2c3e50;
    --secondary-color: #3498db;
    --background-color: #ecf0f1;
    --text-color: #34495e;
    --white: #ffffff;
    --max-width: 1200px;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Poppins', sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: var(--background-color);
    color: var(--text-color);
    line-height: 1.6;
  }

  h1, h2, h3, h4, h5, h6 {
    font-weight: 700;
    line-height: 1.3;
    color: var(--primary-color);
  }

  a {
    text-decoration: none;
    color: var(--secondary-color);
    transition: color 0.3s ease;
  }

  a:hover {
    color: var(--primary-color);
  }

  button {
    border: none;
    cursor: pointer;
    font-family: inherit;
    padding: 10px 20px;
    border-radius: 5px;
    background-color: var(--secondary-color);
    color: var(--white);
    font-weight: 600;
    transition: background-color 0.3s ease;
  }

  button:hover {
    background-color: var(--primary-color);
  }

  img {
    max-width: 100%;
    height: auto;
  }

  .container {
    width: 90%;
    max-width: var(--max-width);
    margin: 0 auto;
  }

  input, textarea {
    font-family: inherit;
    padding: 10px;
    border-radius: 5px;
    border: 1px solid #bdc3c7;
    width: 100%;
  }
`;

export default GlobalStyles;