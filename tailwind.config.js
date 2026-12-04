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
      /* Off-scale steps the components use (text-white/78 etc.). Tailwind only
         generates opacity modifiers that exist in this scale, so without these
         the class is silently dropped and the text falls back to ink. */
      opacity: {
        72: "0.72",
        78: "0.78",
        88: "0.88",
      },
      /*
       * Midnight and electric blue.
       *   navy    – hero, footer, dark cards, the scrolled navbar
       *   accent  – calls to action, highlights, icons, links
       *   page    – the cool off-white canvas the light sections sit on
       *   ink     – body and heading text on light surfaces
       */
      colors: {
        page: "#F5F7FB",
        ink: "#0B1426",
        navy: {
          950: "#050B18",
          900: "#0A1730",
          800: "#0F2142",
          700: "#18305C",
          600: "#24447A",
        },
        accent: {
          50: "#EFF5FF",
          100: "#DCE8FE",
          200: "#C0D6FD",
          300: "#93B8FB",
          400: "#5E95F8",
          500: "#3B82F6",
          600: "#2563EB",
          700: "#1D4ED8",
          800: "#1E3A8A",
        },
        muted: {
          DEFAULT: "#5B6478",
          soft: "#8E97AA",
          line: "#E3E8F0",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "ui-sans-serif", "system-ui", "sans-serif"],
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
        soft: "0 1px 2px rgba(11,20,38,.04), 0 10px 30px -14px rgba(11,20,38,.14)",
        card: "0 1px 2px rgba(11,20,38,.04), 0 18px 40px -26px rgba(11,20,38,.22)",
        lift: "0 30px 60px -26px rgba(11,20,38,.32)",
        pop: "0 40px 80px -30px rgba(11,20,38,.38)",
        accentGlow: "0 14px 32px -14px rgba(37,99,235,.7)",
      },
      backgroundImage: {
        "heading-fade": "linear-gradient(90deg,#8E97AA 0%,#24447A 28%,#0B1426 50%,#24447A 72%,#8E97AA 100%)",
        "chip-dark": "linear-gradient(180deg,#24447A 0%,#0A1730 100%)",
        "tile-dark": "linear-gradient(150deg,#2B57A8 0%,#0F2142 62%,#0A1730 100%)",
        /* faint 56px grid laid over the navy hero and page headers */
        "hero-grid":
          "linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px)",
      },
      backgroundSize: {
        grid: "56px 56px",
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
          "50%": { transform: "translateY(-10px)" },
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
        /* dashboard bars in the hero grow up from the baseline */
        grow: {
          from: { transform: "scaleY(.12)", opacity: ".35" },
          to: { transform: "none", opacity: "1" },
        },
      },
      animation: {
        marquee: "marquee var(--marquee-duration,46s) linear infinite",
        "marquee-reverse": "marqueeReverse var(--marquee-duration,46s) linear infinite",
        floaty: "floaty 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 4s ease-in-out infinite",
        rise: "rise .85s cubic-bezier(.22,1,.36,1) both",
        "rise-lg": "riseLg .8s cubic-bezier(.22,1,.36,1) both",
        "fade-scale": "fadeScale .9s cubic-bezier(.22,1,.36,1) both",
        grow: "grow .9s cubic-bezier(.22,1,.36,1) both",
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
