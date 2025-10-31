/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: false, // or 'media' or 'class'
  theme: {
    fontSize: {
      //Titles font size
      "t-xs": [
        "21px",
        {
          lineHeight: "120%",
        },
      ],
      "t-sm": [
        "24px",
        {
          lineHeight: "120%",
        },
      ],
      "t-md": [
        "28px",
        {
          lineHeight: "120%",
        },
      ],
      "t-lg": [
        "34px",
        {
          lineHeight: "120%",
        },
      ],
      //Titles Small font size
      "ts-xs": [
        "10px",
        {
          lineHeight: "140%",
        },
      ],
      "ts-sm": [
        "12px",
        {
          lineHeight: "140%",
        },
      ],
      "ts-md": [
        "14px",
        {
          lineHeight: "140%",
        },
      ],
      "ts-lg": [
        "16px",
        {
          lineHeight: "140%",
        },
      ],
      "ts-xlg": [
        "21px",
        {
          lineHeight: "140%",
        },
      ],
      //Paragraphs font size
      "p-xs": [
        "10px",
        {
          lineHeight: "140%",
        },
      ],
      "p-sm": [
        "12px",
        {
          lineHeight: "140%",
        },
      ],
      "p-md": [
        "14px",
        {
          lineHeight: "140%",
        },
      ],
      "p-lg": [
        "16px",
        {
          lineHeight: "140%",
        },
      ],
      "p-xlg": [
        "21px",
        {
          lineHeight: "140%",
        },
      ],
    },
    fontFamily: {
      sans: ["Instrument"],
      serif: ["Instrument", "sans-serif"],
      awesome: ["Font Awesome 5 Pro"],
      title: ["Montserrat", "sans-serif"],
      paragraph: ["Instrument"],
    },
    extend: {
      colors: {
        rose: {
          50: "var(--rose-50)",
          100: "var(--rose-100)",
          200: "var(--rose-200)",
          300: "var(--rose-300)",
          400: "var(--rose-400)",
          500: "var(--rose-500)",
          600: "var(--rose-600)",
          700: "var(--rose-700)",
          800: "var(--rose-800)",
          900: "var(--rose-900)",
        },

        blue: {
          100: "var(--blue-100)",
          500: "var(--blue-500)",
          600: "var(--blue-600)",
        },

        neutral: {
          0: "var(--neutral-0)",
          50: "var(--neutral-50)",
          100: "var(--neutral-100)",
          200: "var(--neutral-200)",
          300: "var(--neutral-300)",
          400: "var(--neutral-400)",
          500: "var(--neutral-500)",
          600: "var(--neutral-600)",
          700: "var(--neutral-700)",
        },

        success: {
          100: "var(--success-100)",
          500: "var(--success-500)",
          600: "var(--success-600)",
        },

        warning: {
          100: "var(--warning-100)",
          500: "var(--warning-500)",
          600: "var(--warning-600)",
        },

        dangerous: {
          100: "var(--dangerous-100)",
          500: "var(--dangerous-500)",
          600: "var(--dangerous-600)",
        },

        //text colors
        "button-label": "var(--button-label)",
        background: "var(--background)",
        surface: "var(--surface)",
        stroke: "var(--stroke)",
        disabled: "var(--disabled)",
        label: "var(--label)",
        paragraph: "var(--paragraph)",
        link: "var(--link)",
        title: "var(--title)",
        "link-hover": "var(--link-hover)",

        //gradient colors
        //rose gradient
        "rose-start": "var(--grad-rose-start)",
        "rose-end": "var(--grad-rose-end)",
        //blue-gradient
        "blue-start": "var(--grad-blue-start)",
        "blue-end": "var(--grad-blue-end)",
        //dark blue gradient
        "dark-blue-start": "var(--grad-dark-blue-start)",
        "dark-blue-end": "var(--grad-dark-blue-end)",

        "success-start": "var(--grad-success-start)",
        "success-end": "var(--grad-success-end)",

        "danger-start": "var(--grad-danger-start)",
        "danger-end": "var(--grad-danger-end)",

        "warning-start": "var(--grad-warning-start)",
        "warning-end": "var(--grad-warning-end)",
      },
      fontFamily: {
        sans: ["Instrument"],
        title: ["Montserrat"],
        paragraph: ["Instrument"],
      },
      boxShadow: {
        dropdown: "2px 4px 8px rgba(57, 60, 77, 0.1)",
        input: "0px 1px 3px rgba(0, 0, 0, 0.1)",
        button: "0px 2px 6px 0 rgba(126, 126, 126, 0.15)",
        menu: "4px 0px 16px rgba(57, 60, 77, 0.1)",
        tabs: "0px -1px 2px rgba(57, 60, 77, 0.1)",
        tabDisabled: "inset 0px -2px 3px rgba(57, 60, 77, 0.15)",
        blue: "0px 2px 6px 0px rgba(0, 158, 219, 0.25)",
      },
    },
  },
  plugins: [],
};
