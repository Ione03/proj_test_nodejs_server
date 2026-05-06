/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        t: {
          "bg-page": "var(--color-bg-page)",
          "bg-surface": "var(--color-bg-surface)",
          "bg-surface-hover": "var(--color-bg-surface-hover)",
          "bg-header": "var(--color-bg-header)",
          border: "var(--color-border)",
          "border-light": "var(--color-border-light)",
          "text-primary": "var(--color-text-primary)",
          "text-secondary": "var(--color-text-secondary)",
          "text-muted": "var(--color-text-muted)",
          accent: "var(--color-accent)",
          "accent-hover": "var(--color-accent-hover)",
          "accent-light": "var(--color-accent-light)",
          "accent-light-hover": "var(--color-accent-light-hover)",
          "accent-text": "var(--color-accent-text)",
          danger: "var(--color-danger)",
          "danger-light": "var(--color-danger-light)",
          "danger-light-hover": "var(--color-danger-light-hover)",
          success: "var(--color-success)",
          "drop-border": "var(--color-drop-active-border)",
          "drop-bg": "var(--color-drop-active-bg)",
          icon: "var(--color-icon)",
        },
      },
    },
  },
  plugins: [],
};
