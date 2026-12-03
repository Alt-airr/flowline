import { createGlobalStyle } from 'styled-components';

import { pickThemeColor, pickThemeFontStyles } from '@/theme';

export const GlobalStyle = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html {
    font-size: 62.5%;
  }

  body {
    margin: 0;
    background-color: ${pickThemeColor('BACKGROUND')};
    color: ${pickThemeColor('TEXT_PRIMARY')};
    font-family: var(--font-sans), system-ui, -apple-system, 'Segoe UI', sans-serif;
    ${pickThemeFontStyles('14', '20')};
    -webkit-font-smoothing: antialiased;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button,
  input,
  textarea {
    font-family: inherit;
  }

  :focus-visible {
    outline: 2px solid ${pickThemeColor('PRIMARY')};
    outline-offset: 2px;
  }
`;
