import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        grid: { bg: '#0b0f16', panel: '#101726', accent: '#21e6c1', accent2: '#278ea5', ring: '#2ef2c6' }
      },
      boxShadow: { glow: '0 0 24px rgba(33,230,193,.35)' },
      backgroundImage: { 'radial-glow': 'radial-gradient(60% 60% at 50% 50%, rgba(33,230,193,.25) 0%, rgba(10,14,22,0) 60%)' }
    }
  },
  plugins: [],
}
export default config
