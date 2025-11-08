/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        appRed: "#ff0000",
        appCyan: '#0ff'
    },
  },
},
  plugins: [],
}

