// tailwind.config.js

/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                brand: {
                    primary: "#0d9488", // teal-600
                    secondary: "#ccfbf1", // teal-100
                    hover: "#0f766e", // teal-700
                    // TAMBAHKAN WARNA BARU DI SINI
                    green: "#22c55e", // green-500
                    "green-hover": "#16a34a", // green-600
                    inset: "#f3f4f6", // gray-100
                },
                // TAMBAHKAN WARNA UNTUK SIDEBAR BARU
                sidebar: {
                    bg: "#111827", // gray-900
                    text: "#9ca3af", // gray-400
                    hover: "#374151", // gray-700
                },
                // ------
                background: {
                    light: "#f8fafc", // slate-50
                    panel: "#f1f5f9", // slate-100
                },
                text: {
                    dark: "#1e293b", // slate-800
                    light: "#64748b", // slate-500
                    white: "#ffffff",
                },
                card: {
                    bg: "#ffffff",
                    border: "#e2e8f0", // slate-200
                },
                danger: {
                    DEFAULT: "#dc2626",
                    hover: "#b91c1c",
                },
            },
            fontFamily: {
                inter: ["Inter", "sans-serif"],
                poppins: ["Poppins", "sans-serif"],
            },
            // TAMBAHKAN GRADIENT
            backgroundImage: {
                "sidebar-active": "linear-gradient(145deg, #4F46E5, #8B5CF6)",
            },
        },
    },
    plugins: [],
};