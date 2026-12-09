/** @type {import('tailwindcss').Config} */
export default {
  // Parte 1: a diretiva `content` aponta para o index.html e para todos os arquivos da pasta src
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
      },
      colors: {
        tinta: '#000000',
        lilas: '#ECE8FF',
        cobalto: '#2D3DF5',
        gema: '#FFD23F',
        chiclete: '#FF5FA2',
        folha: '#1FBF75',
        tomate: '#F2412C',
      },
      keyframes: {
        pop: {
          '0%': { transform: 'scale(1)' },
          '40%': { transform: 'scale(1.25)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        pop: 'pop 250ms ease-out',
      },
      boxShadow: {
        duro: '4px 4px 0 0 #000',
        'duro-lg': '8px 8px 0 0 #000',
        'duro-cobalto': '4px 4px 0 0 #2D3DF5',
      },
    },
  },
  plugins: [],
}
