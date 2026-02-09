/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./dist/**/*.{html,js}",   // ملفات مشروعك
    "./node_modules/flowbite/**/*.js"  // ملفات Flowbite
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('flowbite/plugin')   // إضافة البلجن
  ],
  
}


