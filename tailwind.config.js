/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#1A1A1A",
        gold: "#D4AF37",
        ink: "#0F0F0F",
        mist: "#F6F1E7",
        shell: "#DDD6C7",
      },
      fontFamily: {
        heading: ['"Cormorant Garamond"', "serif"],
        body: ['"Manrope"', "sans-serif"],
      },
      boxShadow: {
        gold: "0 20px 60px rgba(212, 175, 55, 0.16)",
        panel: "0 24px 80px rgba(0, 0, 0, 0.35)",
      },
      backgroundImage: {
        "gold-radial":
          "radial-gradient(circle at top, rgba(212, 175, 55, 0.16), transparent 38%)",
        "mesh-dark":
          "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 36%), linear-gradient(180deg, rgba(255,255,255,0.02) 0%, transparent 100%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 8s linear infinite alternate",
      },
    },
  },
  plugins: [],
};
