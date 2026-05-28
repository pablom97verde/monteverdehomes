import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "on-surface-variant": "#444748",
        "inverse-surface": "#303030",
        "surface-bright": "#fbf9f8",
        secondary: "#775a19",
        "surface-variant": "#e4e2e1",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f6f3f2",
        "surface-tint": "#5f5e5e",
        "error-container": "#ffdad6",
        "inverse-primary": "#c8c6c5",
        "on-surface": "#1b1c1c",
        "charcoal-black": "#1A1A1A",
        "tertiary-fixed-dim": "#c8c6c2",
        "on-secondary-fixed-variant": "#5d4201",
        "on-background": "#1b1c1c",
        "primary-container": "#1c1b1b",
        primary: "#000000",
        outline: "#747878",
        error: "#ba1a1a",
        "on-tertiary-fixed": "#1c1c19",
        "on-tertiary": "#ffffff",
        "on-tertiary-container": "#858480",
        "tertiary-container": "#1c1c19",
        "on-primary-fixed-variant": "#474746",
        "on-tertiary-fixed-variant": "#474744",
        surface: "#fbf9f8",
        "tertiary-fixed": "#e5e2de",
        "on-primary-container": "#858383",
        "primary-fixed-dim": "#c8c6c5",
        "on-secondary": "#ffffff",
        "secondary-container": "#fed488",
        "surface-dim": "#dcd9d9",
        "metallic-gold": "#C5A059",
        "secondary-fixed-dim": "#e9c176",
        "on-primary": "#ffffff",
        "stucco-white": "#F4F1ED",
        "on-secondary-container": "#785a1a",
        "on-error-container": "#93000a",
        "on-secondary-fixed": "#261900",
        "on-error": "#ffffff",
        "surface-container": "#f0eded",
        "surface-container-highest": "#e4e2e1",
        "secondary-fixed": "#ffdea5",
        background: "#fbf9f8",
        graphite: "#4D4D4D",
        "inverse-on-surface": "#f3f0f0",
        "primary-fixed": "#e5e2e1",
        "on-primary-fixed": "#1c1b1b",
        "surface-container-high": "#eae8e7",
        "outline-variant": "#c4c7c7",
        tertiary: "#000000",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        foreground: "hsl(var(--foreground))"
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px"
      },
      spacing: {
        "margin-desktop": "80px",
        "section-gap": "120px",
        unit: "8px",
        "margin-mobile": "20px",
        gutter: "24px"
      },
      fontFamily: {
        "body-lg": ["var(--font-montserrat)"],
        "label-caps": ["var(--font-montserrat)"],
        "headline-lg": ["var(--font-playfair)"],
        "display-lg": ["var(--font-playfair)"],
        "headline-md": ["var(--font-playfair)"],
        "headline-lg-mobile": ["var(--font-playfair)"],
        "body-md": ["var(--font-montserrat)"],
        "price-display": ["var(--font-montserrat)"]
      },
      fontSize: {
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "label-caps": ["12px", { lineHeight: "16px", letterSpacing: "0.1em", fontWeight: "600" }],
        "headline-lg": ["48px", { lineHeight: "56px", fontWeight: "600" }],
        "display-lg": ["64px", { lineHeight: "72px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-md": ["32px", { lineHeight: "40px", fontWeight: "500" }],
        "headline-lg-mobile": ["32px", { lineHeight: "40px", fontWeight: "600" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "price-display": ["24px", { lineHeight: "32px", fontWeight: "300" }]
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" }
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" }
        }
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out"
      }
    }
  },
  plugins: [tailwindcssAnimate]
};

export default config;
