/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        urbanist: ['var(--font-urbanist)', 'sans-serif'],
      },
      colors: {
        'boutiq-black': '#131415',
        'boutiq-hover': '#303336',
        'boutiq-white': '#ffffff',
        'boutiq-gray60': '#646768',
        'boutiq-gray30': '#AFB4B6',
        'boutiq-gray15': '#D7D9DA',
        'boutiq-gray8': '#E9EBEC',
        'boutiq-gray5': '#F4F5F5',
        'boutiq-bg': '#ffffff',
        'boutiq-primary': '#0000ff',
      },
      spacing: {
        '1px': '1px',
        '4px': '4px',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.4s ease forwards',
      },
    },
  },
  plugins: [],
}
