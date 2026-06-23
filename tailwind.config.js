/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    colors: {
      black: '#000',
      darkBlue: '#2F4858',
      mainBlue: '#33658A',
      lightBlue: '#86BBD8',
      lightLightBlue: 'rgba(134, 187, 216, 0.38)',
      white: '#FFFFFF',
      mainOrange: '#F26419',
      darkRed: '#C00000',
      lightRed: 'rgba(242, 100, 25, 0.42)',
      mainYellow: '#F6AE2D',
      lightYellow: 'rgba(246, 174, 45, 0.27)',
      borderGray: '#E7E7E7',
      mainGreen: '#0EA513',
      lightGreen: 'rgba(12, 118, 16, 0.2)',
      inputBorderGreen: '#2F4858',
      darkGray: '#7b7b7d',
      disableGray: '#f1f1f1',
      ddGray: '#D5D5D5',
      dGray: '#D9D9D9',
      borderColor: '#D2DAFF',
   
    },
    fontFamily: {

      IRANYekanBold: ["IRANYekanBold", "sans-serif"],
      IRANYekanMedium: ["IRANYekanMedium", "sans-serif"],
      IRANYekanExtra: ["IRANYekanExtra", "sans-serif"],
      BTitr: ["BTitr", "sans-serif"],
      Nastaligh: ["Nastaligh", "sans-serif"],
    },
    boxShadow: {
      semiShadow: "5px 5px 15px 5px rgba(0,0,0,0.25)",
      lightBlueShadow: "0px 4px 4px 2px rgba(134, 187, 216, 0.25)",
      lightBlueShadow2: "0px 2px 4px 2px rgba(134, 187, 216, 0.25)",
      mainBlueButtonShadow: "0px 6px 23px -4px rgba(51, 101, 138, 0.38)",

    },

    screens: {
      'totop': { 'min': '1590px', 'max': '1710px' },
      'd1690': { 'max': '1690px' },
      'sh1570': { 'max': '1570px' },
      '2xl': { 'max': '1536px' },
      'a1475': { 'max': '1475px' },
      'e1440': { 'max': '1440px' },
      'ss1440': { 'min': '1440px' },
      'minxl': { 'max': '1336px' },
      'xl': { 'max': '1280px' },
      'b1115': { 'max': '1160px' },
      'lg': { 'max': '1024px' },
      'z940': { 'max': '940px' },
      'h800': { 'max': '800px' },
      'md': { 'max': '768px' },
      'sm': { 'max': '640px' },
      'c550': { 'max': '550px' },
      'xs': { 'max': '480px' },
      'y408': { 'max': '408px' },
      'k395': { 'max': '395px' },
      'u390': { 'max': '390px' },
      'p365': { 'max': '365px' },
      'q339': { 'max': '339px' },

    },
    backgroundImage: {
      'Pic1-navbar': "url('./assets/img/userImg/NavbarBg.png')",

    }
  },
  plugins: [],
}
