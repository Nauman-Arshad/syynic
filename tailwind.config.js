/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1200px" },
    },
    extend: {
      colors: {
        /* Extracted from the reference design */
        page: "#F6F6F6",
        ink: "#0B0B0C",
        night: "#050506",
        graphite: "#141414",
        lime: {
          50: "#F3FCE6",
          100: "#E7FACB",
          200: "#DEF8B8",
          300: "#D2F5A0", // primary lime used on cards / pills
          400: "#C0E95A",
          500: "#AEDC4A",
          600: "#93C231",
        },
        slate2: {
          DEFAULT: "#232E31", // deep slate card
          light: "#465F5F", // muted teal-slate card
          deep: "#1B2427",
        },
        teal2: "#465F5F",
        muted: {
          DEFAULT: "#6E7275",
          soft: "#9AA0A6",
          line: "#E7E7E7",
        },
        indigoInk: "#241B4F", // metrics numerals
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-outfit)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(2.5rem,6.2vw,4.5rem)", { lineHeight: "1.03", letterSpacing: "-0.03em", fontWeight: "600" }],
        "display-lg": ["clamp(1.9rem,4.2vw,3rem)", { lineHeight: "1.1", letterSpacing: "-0.025em", fontWeight: "600" }],
        "display-md": ["clamp(1.6rem,3vw,2.25rem)", { lineHeight: "1.15", letterSpacing: "-0.02em", fontWeight: "600" }],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(16,24,40,.04), 0 10px 30px -14px rgba(16,24,40,.14)",
        card: "0 1px 2px rgba(16,24,40,.03), 0 22px 46px -26px rgba(16,24,40,.22)",
        lift: "0 30px 60px -26px rgba(16,24,40,.32)",
        pop: "0 40px 80px -30px rgba(16,24,40,.38)",
        bevel:
          "inset 0 1px 0 rgba(255,255,255,.9), 0 1px 1px rgba(16,24,40,.06), 0 14px 26px -14px rgba(16,24,40,.34)",
        pill: "0 12px 26px -10px rgba(0,0,0,.45)",
        limeGlow: "0 18px 38px -16px rgba(146,193,49,.75)",
        insetLine: "inset 0 0 0 1px rgba(255,255,255,.6)",
      },
      backgroundImage: {
        "heading-fade":
          "linear-gradient(90deg,#9BA0A4 0%,#2A2D30 28%,#0B0B0C 50%,#2A2D30 72%,#9BA0A4 100%)",
        "chip-dark": "linear-gradient(180deg,#5B6164 0%,#17191B 100%)",
        "tile-dark": "linear-gradient(150deg,#4E5457 0%,#101214 62%,#000 100%)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translate3d(0,0,0)" },
          to: { transform: "translate3d(-50%,0,0)" },
        },
        marqueeReverse: {
          from: { transform: "translate3d(-50%,0,0)" },
          to: { transform: "translate3d(0,0,0)" },
        },
        floaty: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        pulseGlow: {
          "0%,100%": { opacity: ".55" },
          "50%": { opacity: "1" },
        },
        /* Entrances start faintly visible rather than at 0: Chrome never counts an
           element that first painted at opacity 0 as a largest-contentful-paint
           candidate, which made the tiny navbar logo the reported LCP. */
        rise: {
          from: { opacity: "0.2", transform: "translateY(28px)" },
          to: { opacity: "1", transform: "none" },
        },
        riseLg: {
          from: { opacity: "0.2", transform: "translateY(40px) scale(.97)" },
          to: { opacity: "1", transform: "none" },
        },
        fadeScale: {
          from: { opacity: "0", transform: "scale(1.04)" },
          to: { opacity: "1", transform: "none" },
        },
      },
      animation: {
        marquee: "marquee var(--marquee-duration,46s) linear infinite",
        "marquee-reverse": "marqueeReverse var(--marquee-duration,46s) linear infinite",
        floaty: "floaty 7s ease-in-out infinite",
        "pulse-glow": "pulseGlow 4s ease-in-out infinite",
        rise: "rise .85s cubic-bezier(.22,1,.36,1) both",
        "rise-lg": "riseLg .8s cubic-bezier(.22,1,.36,1) both",
        "fade-scale": "fadeScale .9s cubic-bezier(.22,1,.36,1) both",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(.22,1,.36,1)",
      },
      transitionDuration: {
        400: "400ms",
      },
    },
  },
  plugins: [],
};
