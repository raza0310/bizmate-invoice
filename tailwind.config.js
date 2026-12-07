/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#1769E8',
          blueDark: '#1254BD',
          navy: '#102A43',
          light: '#F6F9FD',
          green: '#18A66A',
          text: '#26364A',
          muted: '#64748B',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      maxWidth: {
        container: '1200px',
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(16, 42, 67, 0.06), 0 1px 2px -1px rgba(16, 42, 67, 0.04)',
        cardHover: '0 12px 24px -6px rgba(16, 42, 67, 0.09), 0 4px 8px -4px rgba(16, 42, 67, 0.05)',
        dashboard: '0 24px 48px -12px rgba(16, 42, 67, 0.12), 0 4px 12px -2px rgba(16, 42, 67, 0.05)',
      },
    },
  },
  plugins: [],
}
