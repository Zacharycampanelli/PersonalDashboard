import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', 
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0f172a',
          accent: '#10b981',
        }
      },
    },
  },
  plugins: [],
};

export default config;