/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
        extend: {
                borderRadius: {
                        lg: 'var(--radius)',
                        md: 'calc(var(--radius) - 2px)',
                        sm: 'calc(var(--radius) - 4px)'
                },
                colors: {
                        background: 'hsl(var(--background))',
                        foreground: 'hsl(var(--foreground))',
                        card: {
                                DEFAULT: 'hsl(var(--card))',
                                foreground: 'hsl(var(--card-foreground))'
                        },
                        popover: {
                                DEFAULT: 'hsl(var(--popover))',
                                foreground: 'hsl(var(--popover-foreground))'
                        },
                        primary: {
                                DEFAULT: 'hsl(var(--primary))',
                                foreground: 'hsl(var(--primary-foreground))'
                        },
                        secondary: {
                                DEFAULT: 'hsl(var(--secondary))',
                                foreground: 'hsl(var(--secondary-foreground))'
                        },
                        muted: {
                                DEFAULT: 'hsl(var(--muted))',
                                foreground: 'hsl(var(--muted-foreground))'
                        },
                        accent: {
                                DEFAULT: 'hsl(var(--accent))',
                                foreground: 'hsl(var(--accent-foreground))'
                        },
                        destructive: {
                                DEFAULT: 'hsl(var(--destructive))',
                                foreground: 'hsl(var(--destructive-foreground))'
                        },
                        border: 'hsl(var(--border))',
                        input: 'hsl(var(--input))',
                        ring: 'hsl(var(--ring))',
                        chart: {
                                '1': 'hsl(var(--chart-1))',
                                '2': 'hsl(var(--chart-2))',
                                '3': 'hsl(var(--chart-3))',
                                '4': 'hsl(var(--chart-4))',
                                '5': 'hsl(var(--chart-5))'
                        }
                        ,
                        sage: {
                                '50': '#f6f8f6',
                                '100': '#e8ede8',
                                '200': '#d1dbd1',
                                '300': '#a8baa8',
                                '400': '#7d987d',
                                '500': '#5d7a5d',
                                '600': '#4a6347',
                                '700': '#3d4f3b',
                                '800': '#334232',
                                '900': '#2b372a',
                        },
                        'cloud-dancer': '#F0EDE5',
                        'nordic': {
                                'white': '#FFFFFF',
                                'light': '#F2F2F2',
                                'grey': '#D9D9D9',
                                'dark': '#222222',
                                'sage': '#7BAE7F',
                        }
                        ,
                        'quiet': {
                                'charcoal': '#2C2F33',
                                'off-white': '#F7F6F3',
                                'neutral': '#D6D2C8',
                                'steel': '#8A8F98',
                                'sage': '#6E7F6A',
                        }
                },
                keyframes: {
                        'accordion-down': {
                                from: {
                                        height: '0'
                                },
                                to: {
                                        height: 'var(--radix-accordion-content-height)'
                                }
                        },
                        'accordion-up': {
                                from: {
                                        height: 'var(--radix-accordion-content-height)'
                                },
                                to: {
                                        height: '0'
                                }
                        }
                },
                animation: {
                        'accordion-down': 'accordion-down 0.2s ease-out',
                        'accordion-up': 'accordion-up 0.2s ease-out'
                ,
                fontFamily: {
                        serif: ['Crimson Text', 'Times New Roman', 'serif'],
                }
                }
        }
  },
  plugins: [require("tailwindcss-animate")],
};