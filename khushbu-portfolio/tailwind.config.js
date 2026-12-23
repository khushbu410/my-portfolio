/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FFF9F0',
        'cream-dark': '#F7EFE3',
        lavender: '#DCD4FF',
        'lavender-deep': '#B8A8FF',
        pink: '#FFDCE5',
        'pink-deep': '#FFB8CA',
        yellow: '#FFE89A',
        'yellow-deep': '#FFD44D',
        charcoal: '#292929',
        'charcoal-soft': '#525252',
        mint: '#D9F2E6',
        'mint-deep': '#9EE0C1',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        hand: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        'playful': '4px 4px 0px 0px #292929',
        'playful-sm': '2px 2px 0px 0px #292929',
        'playful-lg': '6px 6px 0px 0px #292929',
        'soft': '0 10px 40px -10px rgba(41, 41, 41, 0.08)',
        'polaroid': '0 12px 28px -6px rgba(41, 41, 41, 0.14), 0 0 0 1px rgba(41, 41, 41, 0.06)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-medium': 'float 4.5s ease-in-out infinite',
        'wiggle': 'wiggle 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(2deg)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        }
      }
    },
  },
  plugins: [],
}
