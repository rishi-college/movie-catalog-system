/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#0f0f23',
        'dark-card': '#1a1a2e',
        'dark-border': '#16213e',
        'accent': '#e94560',
        'accent-hover': '#d63447',
        'primary-text': '#f5f5f5',
        'secondary-text': '#b8b8b8',
        'edit-btn': '#4f46e5',
        'edit-btn-hover': '#4338ca',
        'delete-btn': '#dc2626',
        'delete-btn-hover': '#b91c1c'
      }
    }
  },
  plugins: []
}
