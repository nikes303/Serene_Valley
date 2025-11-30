// src/styles/GlobalStyles.js
import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
  /* ---------------------------------------------
     CSS Custom Properties for Light & Dark Mode
     --------------------------------------------- */
  :root,
  :root.light-mode {
    /* Grey scale */
    --color-grey-0:    #ffffff;
    --color-grey-50:   #f9fafb;
    --color-grey-100:  #f3f4f6;
    --color-grey-200:  #e5e7eb;
    --color-grey-300:  #d1d5db;
    --color-grey-400:  #9ca3af;
    --color-grey-500:  #6b7280;
    --color-grey-600:  #4b5563;
    --color-grey-700:  #374151;
    --color-grey-800:  #1f2937;
    --color-grey-900:  #111827;

    /* Brand colors */
    --color-brand-50:  #eef2ff;
    --color-brand-100: #e0e7ff;
    --color-brand-200: #c7d2fe;
    --color-brand-500: #6366f1;
    --color-brand-600: #4f46e5;
    --color-brand-700: #4338ca;
    --color-brand-800: #3730a3;
    --color-brand-900: #312e81;

    /* Semantic colors */
    --color-blue-100:   #e0f2fe;
    --color-blue-700:   #0369a1;
    --color-green-100:  #dcfce7;
    --color-green-700:  #15803d;
    --color-yellow-100: #fef9c3;
    --color-yellow-700: #a16207;
    --color-red-100:    #fee2e2;
    --color-red-700:    #b91c1c;
    --color-red-800:    #991b1b;

    /* Utility vars */
    --backdrop-color:   rgba(255, 255, 255, 0.1);
    --shadow-sm:        0 1px 2px rgba(0, 0, 0, 0.04);
    --shadow-md:        0 0.6rem 2.4rem rgba(0, 0, 0, 0.06);
    --shadow-lg:        0 2.4rem 3.2rem rgba(0, 0, 0, 0.12);
    --image-grayscale:  0%;
    --image-opacity:    100%;

    /* Border radii */
    --border-radius-tiny: 3px;
    --border-radius-sm:   5px;
    --border-radius-md:   7px;
    --border-radius-lg:   9px;
  }

  :root.dark-mode {
    /* Grey scale reversed */
    --color-grey-0:    #18212f;
    --color-grey-50:   #111827;
    --color-grey-100:  #1f2937;
    --color-grey-200:  #374151;
    --color-grey-300:  #4b5563;
    --color-grey-400:  #6b7280;
    --color-grey-500:  #9ca3af;
    --color-grey-600:  #d1d5db;
    --color-grey-700:  #e5e7eb;
    --color-grey-800:  #f3f4f6;
    --color-grey-900:  #f9fafb;

    /* Brand colors swapped */
    --color-brand-50:  #4338ca;
    --color-brand-100: #6366f1;
    --color-brand-200: #4f46e5;
    --color-brand-500: #c7d2fe;
    --color-brand-600: #e0e7ff;
    --color-brand-700: #e0f2fe;
    --color-brand-800: #c7d2fe;
    --color-brand-900: #e0e7ff;

    /* Semantic colors swapped */
    --color-blue-100:   #075985;
    --color-blue-700:   #e0f2fe;
    --color-green-100:  #166534;
    --color-green-700:  #dcfce7;
    --color-yellow-100: #854d0e;
    --color-yellow-700: #fef9c3;
    --color-red-100:    #fee2e2;
    --color-red-700:    #b91c1c;
    --color-red-800:    #991b1b;

    /* Utility overrides */
    --backdrop-color:   rgba(0, 0, 0, 0.3);
    --shadow-sm:        0 1px 2px rgba(0, 0, 0, 0.4);
    --shadow-md:        0 0.6rem 2.4rem rgba(0, 0, 0, 0.3);
    --shadow-lg:        0 2.4rem 3.2rem rgba(0, 0, 0, 0.4);
    --image-grayscale:  10%;
    --image-opacity:    90%;
  }

  /* ---------------------------------------------
     Global Reset and Defaults
     --------------------------------------------- */
  *,
  *::before,
  *::after {
    box-sizing: border-box;
    margin:       0;
    padding:      0;
    transition:   background-color 0.3s, border 0.3s;
  }

  html {
    font-size: 62.5%; /* 1rem = 10px */
  }

  body {
    font-family:       "Poppins", sans-serif;
    background-color:  var(--color-grey-50);
    color:             var(--color-grey-700);
    line-height:       1.5;
    min-height:        100vh;
    font-size:         1.6rem;
    transition:        color 0.3s, background-color 0.3s;
  }

  input,
  button,
  textarea,
  select {
    font:  inherit;
    color: inherit;
  }

  button {
    cursor: pointer;
  }

  *:disabled {
    cursor: not-allowed;
  }

  input:disabled,
  select:disabled {
    background-color: var(--color-grey-200);
    color:            var(--color-grey-500);
  }

  input:focus,
  button:focus,
  textarea:focus,
  select:focus {
    outline:        2px solid var(--color-brand-600);
    outline-offset: -1px;
  }

  a {
    color:           inherit;
    text-decoration: none;
  }

  ul {
    list-style: none;
  }

  p,
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    overflow-wrap: break-word;
    hyphens:       auto;
  }

  img {
    max-width: 100%;
    filter:    grayscale(var(--image-grayscale))
               opacity(var(--image-opacity));
  }
`;

export default GlobalStyles;
