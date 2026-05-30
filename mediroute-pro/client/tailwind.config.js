/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,jsx}"],
    theme: {
        extend: {
            colors: {
                surface: { 800: '#0f0e17', 900: '#08070d' },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                heading: ['Cinzel', 'Engravers MT', 'Copperplate', 'serif'],
                sub: ['Playfair Display', 'Georgia', 'serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            transitionDuration: { '400': '400ms' },
        },
    },
    plugins: [],
}
