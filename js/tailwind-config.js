// Unified canonical Tailwind configuration aligned with DESIGN.md
tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: "#6D28D2",
        "primary-hover": "#5B21B6",
        "primary-soft": "#F5F0FF",
        "primary-fixed": "#F3DAFF",
        "on-primary-fixed": "#2F004D",
        "secondary-fixed": "#E7DEFF",
        "on-secondary-fixed": "#1F005F",
        "accent-warm": "#B4690E",
        "badge-hot-bg": "#FDEBD0",
        "badge-hot-text": "#7A4100",
        "badge-best-bg": "#E0F2F1",
        "badge-best-text": "#0F4C4C",
        surface: "#FFFFFF",
        "surface-subtle": "#F7F9FA",
        "on-surface": "#1C1D1F",
        "on-surface-variant": "#4A4D52",
        muted: "#6A6F73",
        border: "#D1D7DC",
        "inverse-surface": "#1C1D1F",
        "inverse-border": "#3E4143",
        "inverse-on-surface": "#F2F0F3",
        "inverse-primary": "#D8B4FE",
        error: "#BA1A1A",
        "error-container": "#FFDAD6",
        "on-error-container": "#93000A"
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"]
      }
    }
  }
};
