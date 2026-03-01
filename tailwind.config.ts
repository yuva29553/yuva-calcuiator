import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        lcd: ['Orbitron', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        // Calculator specific colors
        calculator: {
          body: "hsl(var(--calculator-body))",
          "body-dark": "hsl(var(--calculator-body-dark))",
          border: "hsl(var(--calculator-border))",
        },
        lcd: {
          DEFAULT: "hsl(var(--lcd-background))",
          text: "hsl(var(--lcd-text))",
          border: "hsl(var(--lcd-border))",
        },
        solar: {
          panel: "hsl(var(--solar-panel))",
          cell: "hsl(var(--solar-cell))",
        },
        btn: {
          number: "hsl(var(--btn-number))",
          "number-hover": "hsl(var(--btn-number-hover))",
          "number-text": "hsl(var(--btn-number-text))",
          operation: "hsl(var(--btn-operation))",
          "operation-hover": "hsl(var(--btn-operation-hover))",
          "operation-text": "hsl(var(--btn-operation-text))",
          function: "hsl(var(--btn-function))",
          "function-hover": "hsl(var(--btn-function-hover))",
          "function-text": "hsl(var(--btn-function-text))",
          clear: "hsl(var(--btn-clear))",
          "clear-hover": "hsl(var(--btn-clear-hover))",
          "clear-text": "hsl(var(--btn-clear-text))",
          equals: "hsl(var(--btn-equals))",
          "equals-hover": "hsl(var(--btn-equals-hover))",
          "equals-text": "hsl(var(--btn-equals-text))",
        },
        history: {
          bg: "hsl(var(--history-bg))",
          item: "hsl(var(--history-item))",
          border: "hsl(var(--history-border))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        "fade-in": {
          from: {
            opacity: "0",
          },
          to: {
            opacity: "1",
          },
        },
        "fade-out": {
          from: {
            opacity: "1",
          },
          to: {
            opacity: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.5s ease-out",
        "fade-out": "fade-out 0.5s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
