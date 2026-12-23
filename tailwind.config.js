/** @type {import('tailwindcss').Config} */
// Tailwind is used only for its CSS reset (preflight); all styling lives in src/App.css and src/styles/sections.css.
module.exports = {
  blocklist: ["overline"],
  content: ["./src/**/*.{js,jsx}", "./public/index.html"],
  theme: { extend: {} },
  plugins: [],
};
