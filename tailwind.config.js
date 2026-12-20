/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./index.html'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Quicksand', 'sans-serif'],
            },
            colors: {
                aryaPink: '#FF6B9E',
                aryaPurple: '#8B5CF6',
                aryaBlue: '#38BDF8',
                aryaGreen: '#34D399',
                aryaYellow: '#FBBF24',
                aryaOrange: '#FB923C',
                aryaBg: '#FDF4FF',
            },
            animation: {
                'bounce-short': 'bounceShort 0.5s ease-in-out',
                'pop': 'pop 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                'float': 'float 3s ease-in-out infinite',
                'shake': 'shake 0.4s ease-in-out',
            },
            keyframes: {
                bounceShort: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-12px)' },
                },
                pop: {
                    '0%': { transform: 'scale(0.8)', opacity: '0' },
                    '100%': { transform: 'scale(1)', opacity: '1' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-8px)' },
                },
                shake: {
                    '0%, 100%': { transform: 'translateX(0)' },
                    '20%, 60%': { transform: 'translateX(-8px)' },
                    '40%, 80%': { transform: 'translateX(8px)' },
                }
            }
        }
    },
    plugins: [],
};
