/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
        "colors": {
            "on-primary-container": "#7594cb",
            "surface": "#f8f9fa",
            "secondary": "#775a19",
            "on-primary": "#ffffff",
            "error": "#ba1a1a",
            "tertiary": "#001a27",
            "surface-bright": "#f8f9fa",
            "surface-container-low": "#f3f4f5",
            "primary-fixed-dim": "#aac7ff",
            "inverse-primary": "#aac7ff",
            "outline-variant": "#c4c6d0",
            "surface-container-high": "#e7e8e9",
            "inverse-on-surface": "#f0f1f2",
            "on-error": "#ffffff",
            "on-tertiary-fixed-variant": "#2c4a5c",
            "on-secondary-fixed-variant": "#5d4201",
            "on-surface-variant": "#43474f",
            "surface-container-lowest": "#ffffff",
            "on-primary-fixed": "#001b3e",
            "surface-container-highest": "#e1e3e4",
            "surface-dim": "#d9dadb",
            "tertiary-fixed-dim": "#accbe0",
            "primary-fixed": "#d6e3ff",
            "inverse-surface": "#2e3132",
            "on-error-container": "#93000a",
            "on-secondary-container": "#785a1a",
            "surface-tint": "#3f5f92",
            "outline": "#747780",
            "on-primary-fixed-variant": "#264779",
            "on-tertiary-container": "#7997ab",
            "on-surface": "#191c1d",
            "surface-variant": "#e1e3e4",
            "secondary-fixed": "#ffdea5",
            "tertiary-container": "#0e2f40",
            "on-tertiary-fixed": "#001e2d",
            "on-tertiary": "#ffffff",
            "on-secondary-fixed": "#261900",
            "tertiary-fixed": "#c8e7fd",
            "secondary-container": "#fed488",
            "primary-container": "#002b5c",
            "surface-container": "#edeeef",
            "secondary-fixed-dim": "#e9c176",
            "on-secondary": "#ffffff",
            "on-background": "#191c1d",
            "error-container": "#ffdad6",
            "background": "#f8f9fa",
            "primary": "#001736"
        },
        "borderRadius": {
            "DEFAULT": "0.125rem",
            "lg": "0.25rem",
            "xl": "0.5rem",
            "full": "0.75rem"
        },
        "fontFamily": {
            "headline": ["Manrope", "sans-serif"],
            "body": ["Inter", "sans-serif"],
            "label": ["Inter", "sans-serif"]
        }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
};
