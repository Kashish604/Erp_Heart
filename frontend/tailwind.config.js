/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Heart Health Red Colors
        heartRed: "#D32F2F",      // Bright, clear red - primary accent
        heartRedDark: "#C62828",   // Deep red - for hover states
        
        // Trust & Health Blue Colors
        healthBlue: "#2196F3",     // Vibrant blue - primary blue
        healthBlueDark: "#1E88E5",  // Deep blue - for hover states
        
        // Medical White
        medicalWhite: "#FFFFFF",   // Clean white background
      }
    },
  },
  plugins: [
  require('@tailwindcss/forms'),
  require('@tailwindcss/typography'),
  require('@tailwindcss/aspect-ratio'),
],
}
