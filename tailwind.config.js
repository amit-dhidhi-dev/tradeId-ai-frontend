/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/pages/**/*.{js,jsx,ts,tsx}',
        './src/components/**/*.{js,jsx,ts,tsx}',
        './src/app/**/*.{js,jsx,ts,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                tradeiq: {
                    base: '#020617',
                    surface: '#0F172A',
                    'surface-light': '#1E293B',
                    border: '#1E293B',
                    'border-highlight': '#334155',
                    primary: '#22D3EE',
                    secondary: '#818CF8',
                    accent: '#F472B6',
                    bull: '#10B981',
                    bear: '#F43F5E',
                    'text-vibrant': '#F8FAFC',
                    'text-main': '#CBD5E1',
                    'text-dim': '#64748B',
                },
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Outfit', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            boxShadow: {
                'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
                'glow-primary': '0 0 20px rgba(34, 211, 238, 0.2)',
                'glow-bull': '0 0 20px rgba(16, 185, 129, 0.2)',
                'glow-bear': '0 0 20px rgba(244, 63, 94, 0.2)',
                'glow-bull-inset': 'inset 0 0 20px rgba(16, 185, 129, 0.05)',
                'glow-bear-inset': 'inset 0 0 20px rgba(244, 63, 94, 0.05)',
            },
            animation: {
                'shimmer': 'shimmer 2s infinite linear',
                'float': 'float 3s ease-in-out infinite',
                'slide-in': 'slideIn 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
            },
            keyframes: {
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-5px)' },
                },
                slideIn: {
                    '0%': { opacity: '0', transform: 'translateY(10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
            },
        },
    },
    plugins: [],
}