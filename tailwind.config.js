/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0F1530',
        navy: {
          DEFAULT: '#141B3D',
          light: '#1E2A5E',
          soft: '#2C3766',
        },
        accent: {
          DEFAULT: '#3E63DD',
          light: '#6E8CF0',
          soft: '#EEF2FF',
        },
        gold: '#F0A93B',
        cloud: '#F6F8FC',
        mist: '#EDF1F9',
        slate: {
          50: '#F8FAFC',
          400: '#8891A8',
          500: '#69718A',
          600: '#535B72',
        },
      },
      fontFamily: {
        display: ['Sora', 'ui-sans-serif', 'system-ui'],
        body: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        soft: '0 8px 30px -8px rgba(20, 27, 61, 0.12)',
        card: '0 4px 20px -4px rgba(20, 27, 61, 0.08)',
        lift: '0 20px 40px -12px rgba(20, 27, 61, 0.25)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      backgroundImage: {
        'route-dash': "linear-gradient(90deg, transparent 50%, currentColor 50%)",
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        dash: {
          to: { strokeDashoffset: 0 },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
