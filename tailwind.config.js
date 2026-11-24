/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./index.html"],

  theme: {
    extend: {
      colors: {
        // Brand colors
        primary: {
          DEFAULT: "#26428B",
          hover: "#1F356F",
          active: "#192B5C",
          light: "#E9EDF8",
        },

        secondary: {
          DEFAULT: "#516AC8",
          hover: "#4359B0",
          light: "#EDF0FA",
        },

        accent: {
          DEFAULT: "#E3AF64",
          hover: "#C6A75E",
          light: "#FAEBD7",
        },

        // Base colors
        navy: "#0F1939",
        cream: "#FAEBD7",
        beige: "#E8DCC8",
        gold: "#C6A75E",

        // Blue palette
        blue: "#26428B",
        "light-blue": "#BDD8E9",
        "sky-blue": "#7BBDE8",
        "steel-blue": "#49769F",
        "deep-blue": "#0A4174",
        "midnight-blue": "#001D39",

        // Teal palette
        teal: "#4E8EA2",
        "light-teal": "#6EA2B3",
        cyan: "#54ACBF",
        "light-cyan": "#A7EBF2",

        // Green palette
        green: "#1F9D6B",
        "light-green": "#DDF3EA",

        // Red palette
        red: "#C00645",
        "light-red": "#E1848C",
        burgundy: "#561C24",
        wine: "#6D2932",

        // Orange palette
        orange: "#E99856",
        "light-orange": "#FAEBD7",

        // Purple & pink palette
        purple: "#7B337E",
        violet: "#6667AB",
        "deep-purple": "#420D4B",
        "dark-purple": "#210635",
        mauve: "#824D69",
        pink: "#EAA8AC",
        "light-pink": "#F5D5E0",

        // Text colors
        "dark-text": "#0F1939",
        medium: "#475569",
        light: "#64748B",
        xlight: "#94A3B8",
        inverse: "#FFFFFF",

        // Border colors
        border: {
          DEFAULT: "#DCE1EA",
          light: "#E9EDF2",
          dark: "#1F2A44",
        },

        // Semantic colors
        success: {
          DEFAULT: "#1F9D6B",
          hover: "#178456",
          text: "#146C43",
        },

        error: {
          DEFAULT: "#C00645",
          hover: "#A00539",
          text: "#C00645",
          border: "#E1848C",
        },

        danger: {
          DEFAULT: "#C00645",
          hover: "#A00539",
        },

        warning: {
          DEFAULT: "#E99856",
          hover: "#D47B35",
          text: "#854A16",
        },

        info: {
          DEFAULT: "#26658C",
          hover: "#1D5070",
        },

        // Background colors
        bg: {
          dark: "#0F1939",
          light: "#F8F7F5",
          surface: "#FFFFFF",
          muted: "#F1F3F7",
          cream: "#FAEBD7",
          beige: "#E8DCC8",

          success: "#E8F6EF",
          error: "#FBE9EC",
          warning: "#FFF1E6",
          info: "#E8F2F8",
        },

        // Dashboard chart colors
        chart: {
          1: "#26428B",
          2: "#516AC8",
          3: "#4E8EA2",
          4: "#E3AF64",
          5: "#7B337E",
          6: "#E1848C",
          7: "#E99856",
          8: "#7BBDE8",
        },

        // Fitness & nutrition colors
        calories: "#E99856",
        protein: "#26428B",
        carbs: "#E3AF64",
        fats: "#824D69",
        water: "#26658C",
        workout: "#516AC8",
      },
    },
  },

  corePlugins: {
    preflight: false,
  },

  plugins: [],
};
