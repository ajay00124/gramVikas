/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'rural-green': '#2E7D32',
                'rural-light-green': '#A5D6A7',
                'rural-blue': '#1976D2',
                'rural-light-blue': '#BBDEFB',
            }
        },
    },
    plugins: [],
}
