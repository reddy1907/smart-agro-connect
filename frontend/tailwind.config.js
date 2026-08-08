module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          purple: "#a855f7",
          hover: "#9333ea",
          light: "#c084fc",
        },
        bg: {
          dark: "#0f172a",
          secondary: "#1e293b",
          tertiary: "#334155",
        },
        text: {
          primary: "#f1f5f9",
          secondary: "#94a3b8",
          muted: "#64748b",
        },
        glass: {
          light: "rgba(255, 255, 255, 0.05)",
          border: "rgba(148, 163, 184, 0.1)",
        },
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #a855f7 0%, #9333ea 100%)",
        "gradient-dark": "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
      },
      boxShadow: {
        glass: "0 4px 16px rgba(0, 0, 0, 0.2)",
        "glow-purple": "0 4px 12px rgba(168, 85, 247, 0.3)",
        card: "0 4px 16px rgba(0, 0, 0, 0.2)",
      },
      backdropBlur: {
        glass: "12px",
      },
      borderRadius: {
        card: "18px",
        button: "999px",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "slide-up": "slideUp 0.35s ease-out",
        "fade-in": "fadeIn 0.3s ease-out",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      transitionDuration: {
        250: "250ms",
        350: "350ms",
      },
    },
  },
  plugins: [],
};
