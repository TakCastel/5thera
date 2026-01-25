/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        ui: {
          bg: 'rgb(var(--ui-bg) / <alpha-value>)',
          surface: 'rgb(var(--ui-surface) / <alpha-value>)',
          surface2: 'rgb(var(--ui-surface-2) / <alpha-value>)',
          text: 'rgb(var(--ui-text) / <alpha-value>)',
          muted: 'rgb(var(--ui-muted) / <alpha-value>)',
          ring: 'rgb(var(--ui-ring) / <alpha-value>)',
          accent: 'rgb(var(--ui-accent) / <alpha-value>)',
          'accent-strong': 'rgb(var(--ui-accent-strong) / <alpha-value>)',
          onaccent: 'rgb(var(--ui-on-accent) / <alpha-value>)',
          gold: 'rgb(var(--ui-gold) / <alpha-value>)',
          'gold-strong': 'rgb(var(--ui-gold-strong) / <alpha-value>)'
        }
      },
      borderRadius: {
        ui: 'var(--ui-radius)',
        'ui-lg': 'var(--ui-radius-lg)'
      },
      boxShadow: {
        ui: '0 10px 30px rgb(0 0 0 / 0.35)',
        'ui-soft': '0 8px 18px rgb(0 0 0 / 0.22)'
      }
    }
  },
  plugins: []
}

