/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      keyframes: {
        "fade": {
          "0%": {opacity: "0"},
          "100%": {opacity: "1"}
        }
      },
      animation: {
        "fade": "fade 0.5s ease-in"
      },
      transitionProperty: {
        "height": "height"
      },
      colors: {
        primary: {
          light: "theme(colors.red.100)",
          base: "theme(colors.red.600)",
          dark: "theme(colors.red.900)",
        },
        secondary: {
          light: "theme(colors.yellow.100)",
          base: "theme(colors.yellow.600)",
          dark: "theme(colors.yellow.900)",
        },
        common: {
          light: "theme(colors.neutral.100)",
          base: "theme(colors.neutral.600)",
          dark: "theme(colors.neutral.900)",
        },
      },
      boxShadow: {
        primary: "0 0 4px 1px theme(colors.red.600)",
        "primary-light": "0 0 4px 1px theme(colors.red.100)",
        secondary: "0 0 4px 1px theme(colors.yellow.600)",
        "secondary-light": "0 0 4px 1px theme(colors.yellow.100)",
        common: "0 0 4px 1px theme(colors.neutral.600)",
        "common-light": "0 0 4px 1px theme(colors.neutral.100)",
      }
    },
    screens: {
      "mobile": "300px",
      "tablet": "770px",
      "laptop": "1370px",
      "desktop": "1900px"
    },
  },
  plugins: [],
}
