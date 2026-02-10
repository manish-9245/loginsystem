/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./ui/**/*.{html,js}"],
    theme: {
        extend: {
            colors: {
                bg: '#0f172a',    // Dark blue background
                glass: 'rgba(255, 255, 255, 0.1)',
                primary: '#3b82f6', // Bright blue
                secondary: '#10b981', // Emerald green
                accent: '#f59e0b', // Amber
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
