export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0b1120',
        panel: 'rgba(255,255,255,0.08)',
        accent: '#7c3aed'
      },
      boxShadow: {
        glass: '0 20px 50px rgba(15, 23, 42, 0.35)'
      }
    }
  },
  plugins: []
};
