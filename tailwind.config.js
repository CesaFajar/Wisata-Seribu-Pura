/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#40533A",
        cream: "#F8F5EE",
        sand: "#EDE6D8",
        ink: "#24251F"
      },
      boxShadow: {
        soft: "0 12px 35px rgba(45, 48, 37, .08)",
        lift: "0 18px 45px rgba(45, 48, 37, .16)"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "toast-in": {
          "0%": { opacity: "0", transform: "translateY(12px) scale(.98)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        pop: {
          "0%": { transform: "scale(.6)" },
          "55%": { transform: "scale(1.3)" },
          "100%": { transform: "scale(1)" },
        },
        "slow-zoom": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.08)" },
        },
      },
      animation: {
        "fade-up": "fade-up .8s cubic-bezier(.2,.7,.2,1) both",
        "fade-in": "fade-in .45s ease both",
        "toast-in": "toast-in .28s ease both",
        pop: "pop .35s ease both",
        "slow-zoom": "slow-zoom 22s ease-out both",
      },
    },
  },
  plugins: [],
};
