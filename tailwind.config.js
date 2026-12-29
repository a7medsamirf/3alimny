/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF7EC',
        paper: '#FFFFFF',
        ink: '#14224A',
        night: '#111A38',
        sun: '#FFD233',
        bubble: '#FF6B6B',
        aqua: '#3E6FC4',
        leaf: '#17A97C',
        tangerine: '#FF9E3D',
        grape: '#B4A4EE',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      boxShadow: {
        hard: '4px 4px 0 #0E1730',
        hardsm: '2px 2px 0 #0E1730',
        hardlg: '7px 7px 0 #0E1730',
      },
      backgroundImage: {
        dots: 'radial-gradient(#2A3763 1.5px, transparent 1.5px)',
      },
      backgroundSize: {
        dots: '18px 18px',
      },
      fontFamily: {
        arabic: ['AppUI', '"Noto Sans Arabic"', '"Segoe UI"', 'Tahoma', 'system-ui', 'sans-serif'],
        glyph: ['AppGlyph', '"Noto Naskh Arabic"', '"Noto Kufi Arabic"', 'Tahoma', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
