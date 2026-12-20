/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gw: {
          yellow: '#FFD400',
          amber: '#F5B800',
          mustard: '#E8A817',
          black: '#111111',
          charcoal: '#1C1B19',
          cream: '#FFFDF5',
          kraft: '#D9B68C',
          kraftDark: '#B88D5E',
          tomato: '#D9381E',
        },
      },
      fontFamily: {
        fa: ['Vazirmatn', 'system-ui', 'sans-serif'],
        en: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Vazirmatn', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeRtl: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(50%)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-8px) rotate(1.5deg)' },
        },
        cheekPop: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.09)' },
        },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        marqueeRtl: 'marqueeRtl 28s linear infinite',
        floatSlow: 'floatSlow 5s ease-in-out infinite',
        cheekPop: 'cheekPop 2.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
