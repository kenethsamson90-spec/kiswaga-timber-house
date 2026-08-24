/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#F2F7F4',
          100: '#DFEDE7',
          200: '#BED9CF',
          300: '#93BFB0',
          400: '#649E8C',
          500: '#437F6D',
          600: '#326355',
          700: '#284F44',
          800: '#224038',
          900: '#1D3630',
          950: '#0C1B17',
        },
        wood: {
          50: '#FDF8F3',
          100: '#F8EFE4',
          200: '#F0DDC7',
          300: '#E4C3A3',
          400: '#D5A47A',
          500: '#BA8454',
          600: '#9F683D',
          700: '#805030',
          800: '#68412B',
          900: '#553625',
          950: '#2F1B11',
        },
        amber: {
          50: '#FFFDF5',
          100: '#FFF9E6',
          200: '#FEF0BF',
          300: '#FDE48F',
          400: '#FCD259',
          500: '#F5B726',
          600: '#D99511',
          700: '#B0720C',
          800: '#8E5A10',
          900: '#754A12',
        },
        charcoal: {
          50: '#F7F7F7',
          100: '#EFEFEF',
          200: '#DFDFDF',
          300: '#C5C5C5',
          400: '#9E9E9E',
          500: '#767676',
          600: '#575757',
          700: '#3D3F3E',
          800: '#242726',
          900: '#161918',
          950: '#0E100F',
        },
        cream: {
          50: '#FCFBF8',
          100: '#FAF7F1',
          200: '#F3EDE1',
          300: '#EBE0CE',
          400: '#DECDB3',
        },
        gold: {
          light: '#EAD196',
          DEFAULT: '#C5A059',
          dark: '#9A7532',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Cinzel"', '"Playfair Display"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 20px 40px -15px rgba(12, 27, 23, 0.25)',
        'luxury-dark': '0 20px 50px -10px rgba(0, 0, 0, 0.6)',
        'wood-glow': '0 0 35px rgba(186, 132, 84, 0.25)',
        'forest-glow': '0 0 35px rgba(50, 99, 85, 0.3)',
      },
      backgroundImage: {
        'wood-pattern': "radial-gradient(rgba(186, 132, 84, 0.08) 1px, transparent 1px)",
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'reveal': 'reveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.8 },
        },
        reveal: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
