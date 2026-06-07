/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'luxe-black': '#1A1A1A',
        'luxe-cream': '#F9F8F6',
        'luxe-taupe': '#8C7D70',
        'luxe-charcoal': '#2A2A2A',
        'luxe-sand': '#E8E3DE',
        'luxe-mist': '#D4CEC8',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'widest': '0.2em',
        'wider': '0.15em',
        'wide': '0.1em',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      fontSize: {
        'display': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'heading-1': ['3.5rem', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'heading-2': ['2.75rem', { lineHeight: '1.2', letterSpacing: '0.02em' }],
        'heading-3': ['1.75rem', { lineHeight: '1.3', letterSpacing: '0.05em' }],
        'heading-4': ['1.25rem', { lineHeight: '1.4', letterSpacing: '0.08em' }],
        'body-lg': ['1.125rem', { lineHeight: '1.7' }],
        'body': ['1rem', { lineHeight: '1.7' }],
        'body-sm': ['0.875rem', { lineHeight: '1.6' }],
        'overline': ['0.75rem', { lineHeight: '1.2', letterSpacing: '0.15em' }],
        'tiny': ['0.6875rem', { lineHeight: '1.3', letterSpacing: '0.1em' }],
      },
      transitionDuration: {
        'slow': '600ms',
        'slower': '800ms',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
      },
    },
  },
  plugins: [],
}