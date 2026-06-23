/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "kopi-dark": "#1e1b18",
        "kopi-cream": "#f4ebd0",
        "kopi-accent": "#aa7c11",
      },
      // Menambahkan konfigurasi font tulisan tangan (Caveat) secara global
      fontFamily: {
        tulisantangan: ["Caveat", "cursive"],
      },
    },
  },
  plugins: [],
};
