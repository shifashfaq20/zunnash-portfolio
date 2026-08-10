// import type { Config } from "tailwindcss";

// const config: Config = {
//   content: [
//     "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
//     "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
//     "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
//   ],
//   theme: {
//     extend: {
//       colors: {
//         background: "var(--background)",
//         foreground: "var(--foreground)",
//       },
//     },
//   },
//   plugins: [],
// };
// export default config;


//tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pastel: {
          pink: "#F8C8DC",
          "pink-light": "#FDE2E4",
          "pink-dark": "#E8A0BF",
          lavender: "#D5B9F5",
          "lavender-light": "#E8D5F5",
          "lavender-dark": "#B68FE8",
          peach: "#FFDAB9",
          "peach-light": "#FFE8D0",
          mint: "#B5EAD7",
          "mint-light": "#D0F0E0",
          blue: "#B5D8F7",
          "blue-light": "#D0E8FF",
          cream: "#FFF8F0",
          "cream-dark": "#F5EDE3",
          rose: "#F2C1D1",
          "rose-dark": "#D4889E",
          mauve: "#C9A9D8",
          sage: "#C7D9B7",
          butter: "#FFF3C7",
          coral: "#FFB5A7",
        },
        text: {
          primary: "#2D2D3A",
          secondary: "#5A5A72",
          muted: "#8888A0",
          light: "#B0B0C8",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Poppins", "system-ui", "sans-serif"],
        script: ["Dancing Script", "cursive"],
      },
      backgroundImage: {
        "gradient-pastel":
          "linear-gradient(135deg, #FDE2E4 0%, #E8D5F5 50%, #D0E8FF 100%)",
        "gradient-warm":
          "linear-gradient(135deg, #FFDAB9 0%, #F8C8DC 50%, #D5B9F5 100%)",
        "gradient-cool":
          "linear-gradient(135deg, #B5D8F7 0%, #D5B9F5 50%, #F8C8DC 100%)",
        "gradient-soft":
          "linear-gradient(180deg, #FFF8F0 0%, #FDE2E4 50%, #E8D5F5 100%)",
        "gradient-hero":
          "linear-gradient(135deg, #FFF8F0 0%, #FDE2E4 25%, #E8D5F5 50%, #D0E8FF 75%, #D0F0E0 100%)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "float-slower": "float 10s ease-in-out infinite",
        shimmer: "shimmer 3s ease-in-out infinite",
        "gradient-shift": "gradientShift 8s ease infinite",
        "fade-in-up": "fadeInUp 0.8s ease-out",
        "fade-in-left": "fadeInLeft 0.8s ease-out",
        "fade-in-right": "fadeInRight 0.8s ease-out",
        "scale-in": "scaleIn 0.6s ease-out",
        blob: "blob 7s infinite",
        "spin-slow": "spin 20s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        shimmer: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeInLeft: {
          "0%": { opacity: "0", transform: "translateX(-40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        fadeInRight: {
          "0%": { opacity: "0", transform: "translateX(40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        blob: {
          "0%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(30px, -50px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.9)" },
          "100%": { transform: "translate(0px, 0px) scale(1)" },
        },
      },
      boxShadow: {
        pastel: "0 4px 20px rgba(248, 200, 220, 0.3)",
        "pastel-lg": "0 8px 40px rgba(213, 185, 245, 0.3)",
        "pastel-xl": "0 12px 60px rgba(181, 216, 247, 0.3)",
        "glow-pink": "0 0 30px rgba(248, 200, 220, 0.4)",
        "glow-lavender": "0 0 30px rgba(213, 185, 245, 0.4)",
        "inner-soft": "inset 0 2px 10px rgba(0,0,0,0.05)",
      },
      borderRadius: {
        blob: "30% 70% 70% 30% / 30% 30% 70% 70%",
      },
    },
  },
  plugins: [],
};

export default config;