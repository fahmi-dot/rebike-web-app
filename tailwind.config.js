export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                brand: {
                    primary: "#0d9488",
                    secondary: "#ccfbf1",
                    hover: "#0f766e",
                    green: "#22c55e",
                    "green-hover": "#16a34a",
                    inset: "#f3f4f6",
                },
                sidebar: {
                    bg: "#111827",
                    text: "#9ca3af",
                    hover: "#374151",
                },
                background: {
                    light: "#f8fafc",
                    panel: "#f1f5f9",
                },
                text: {
                    dark: "#1e293b",
                    light: "#64748b",
                    white: "#ffffff",
                },
                card: {
                    bg: "#ffffff",
                    border: "#e2e8f0",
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
            backgroundImage: {
                "sidebar-active": "linear-gradient(145deg, #4F46E5, #8B5CF6)",
            },
        },
    },
    plugins: [],
};