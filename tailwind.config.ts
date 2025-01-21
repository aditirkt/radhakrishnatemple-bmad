import type { Config } from 'tailwindcss';

import * as tailwindAnimate from 'tailwindcss-animate';

export default {
  darkMode: ['class'],
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        ptserif: ['var(--font-ptserif)'],
        'olga-ctt': ['Olga-Ctt'],
        'satoshi-light': ['Satoshi-Light'],
        'satoshi-regular': ['Satoshi-Regular'],
        'satoshi-medium': ['Satoshi-Medium'],
        'satoshi-bold': ['Satoshi-Bold'],
        'satoshi-black': ['Satoshi-Black'],
      },
      letterSpacing: {
        space: '0.28px',
        negative: '-0.16px',
        'extra-negative': '-1.6px',
      },
      colors: {
        primary: '#645743',
        'primary-light': '#948C80',
        heading: '#291900',
        'warm-gray': '#F0EBE1',
        'dark-beige': '#DAD3C8',
        beige: 'hsla(36, 83.8%, 69.21%, 0.3)',
        'light-beige': '#FFF3DD',
        'medium-beige': '#F8D7A4',
        milky: '#FFFBF2',
        'milky-50': 'rgba(255, 251, 242, 0.50)',
        'light-green': '#EDF3E5',
        button: '#EF6F1F',
        cream: '#FDF3E4',
        'cream-light': '#FEF7ED',
        'light-text': '#3A2D27B2',
        'light-blue': '#DEE6FC',
        'light-pink': '#FFE7E1',
        'light-gray': '#F5F3F1',
        'white-70': 'rgba(255, 255, 255, 0.70)',
        'blur-gray': 'rgba(29, 20, 14, 0.24)',
        'events-section-bg': '#FBE5C44D',
        'light-brown': '#B7A68C',
        disabled: '#EBEBE4',
        success: '#28A736',
        error: '#EF1F1F',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [tailwindAnimate],
} satisfies Config;
