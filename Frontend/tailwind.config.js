/** @type {import('tailwindcss').Config} */

import withMT from '@material-tailwind/react/utils/withMT'
export default withMT({
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    'node_modules/flowbite-react/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        pverde: '#7BAE9E',
        sbeige: '#d3c8b5f1',
        letrasHead: '#FFFFFF',
        letrasbeige: '#d3c8b5f1',
        negroClaro: '#0D0D0D',
        verdeOscuro: '#4F7768',
        marronClaro: '#38bdf8',
        marronForm: '#7C593B',
      },
      backgroundImage: {
        'hero-Img': "url('src/assets/img/imgHero.jpg')",
        'reserva-Img': "url('src/assets/img/reserva.jpg')",
        'footer-texture': "url('/img/footer-texture.png')",
        'login-Img': "url('src/assets/img/login.jpg')",
        'mar-img':"url('src/assets/img/mar.jpg')",
        'fac-img':"url('src/assets/img/facial.jpg')",
        'cor-img':"url('src/assets/img/corporal.jpg')",
        'cor1-img':"url('src/assets/img/corporal1.jpg')",
        'mas-img':"url('src/assets/img/masaje.jpg')",
        'tes1-img':"url('src/assets/img/Carlos.jpg')",
        'tes2-img':"url('src/assets/img/Maria.jpg')",
        'tes3-img':"url('src/assets/img/Juan.jpg')",
        'porla-img':"url('src/assets/img/porla.jpg')",

      },
      fontFamily: {
        workSans: ['Work Sans', 'sans-serif'],
        satisfy: ['Satisfy', 'sans-serif'],
      },
      screens: {
        sm: '540px',
        // => @media (min-width: 640px) { ... }

        md: '800px',
        // => @media (min-width: 768px) { ... }

        lg: '1024px',
        // => @media (min-width: 1024px) { ... }

        xl: '1280px',
        // => @media (min-width: 1280px) { ... }

        '2xl': '1536px',
        // => @media (min-width: 1536px) { ... }
      },
    },
  },
  plugins: [require('flowbite/plugin')],
})
