/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{html,js,}"],
  theme: {
    extend: {
      fontFamily: {
        title: ['Poppins', 'sans-serif'],
      },
      colors: {
        primary: "#000000",
        secondary: "#051C10",
        tertiary: "#EBF5F0",
        thirdop: "#116E70",
      },
      animation: {
        'spin-slow': 'spin 10s linear infinite',
        'pulse-glow': 'pulseGlow 2.8s ease-in-out infinite',
        
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(56,189,248,0.6)' },
          '50%': { boxShadow: '0 0 45px rgba(56,189,248,0.9)' },
        },
        
       
      },



    },
  },
  plugins: [],
}
