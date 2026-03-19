/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          light: "#F9F07A", // Soft Yellow
          DEFAULT: "#FDC33F", // Golden Amber
          dark: "#E5AF39",
        },
        secondary: {
          light: "#FFAE73",
          DEFAULT: "#F79044", // Warm Orange
          dark: "#DE813A",
        },
        accent: {
          light: "#FF7E7E",
          DEFAULT: "#F65353", // Coral Red
          dark: "#D94848",
        },
        surface: {
          50: "#FDFFF5", // Pale Lime Tint
          100: "#EAF9D1", // Pale Lime
          200: "#F9F07B", // Soft Yellow
          300: "#FDC340", // Golden
          400: "#F79045", // Orange
        },
        slate: {
          800: "#2D2621", // Warm Deep Slate (Tinted Red/Brown)
          500: "#5F544D", // Muted Warm Slate
        }
      },
      fontFamily: {
        heading: ["Inter", "sans-serif"],
        body: ["Plus Jakarta Sans", "sans-serif"],
      },
      backgroundImage: {
        'soft-gradient': 'linear-gradient(135deg, #FDFFF5 0%, #F9F07B 100%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(253, 195, 63, 0.4) 0%, rgba(253, 255, 245, 0.1) 100%)',
        'shady-vignette': 'radial-gradient(circle, transparent 40%, rgba(45, 38, 33, 0.05) 100%)',
      },
      boxShadow: {
        'neumorphic': '10px 10px 20px #e1e3d6, -10px -10px 20px #ffffff',
        'neumorphic-sm': '5px 5px 10px #e1e3d6, -5px -5px 10px #ffffff',
        'neumorphic-inset': 'inset 6px 6px 12px #e1e3d6, inset -6px -6px 12px #ffffff',
        'glass': '0 8px 32px 0 rgba(253, 195, 63, 0.1)',
        'premium-hover': '0 20px 40px -12px rgba(253, 195, 63, 0.2)',
      },
      animation: {
        'float': 'float 8s ease-in-out infinite',
        'slow-drift': 'slow-drift 15s linear infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        'slow-drift': {
          '0%': { transform: 'translate(0, 0)' },
          '100%': { transform: 'translate(20px, 20px)' },
        }
      }
    },
  },
  plugins: [],
}
