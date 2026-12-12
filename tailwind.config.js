/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: { DEFAULT: "#F6EEE7", deep: "#EEE1D6" },
        ink: { DEFAULT: "#1F1B18", muted: "#6B625B", faint: "#7A7069" },
        accent: { DEFAULT: "#E8552D", soft: "#F4B49E" },
        // Soft accents for highlights and topics. `deep` is for text on white or `soft`.
        sky: { soft: "#DCE9F2", DEFAULT: "#9CC3DE", deep: "#2E5E80" },
        sage: { soft: "#E2EAD6", DEFAULT: "#AEC596", deep: "#46603A" },
        apricot: { soft: "#FADFC8", DEFAULT: "#F2B48A", deep: "#8A4519" },
      },
      fontFamily: {
        serif: ['"Instrument Serif"', '"Iowan Old Style"', "Georgia", "serif"],
        sans: ["Inter", "-apple-system", "system-ui", '"Helvetica Neue"', "Arial", "sans-serif"],
        mono: ["ui-monospace", '"SF Mono"', "Menlo", "Consolas", "monospace"],
      },
      keyframes: {
        // On/off blink with no fade, like a pixel cursor.
        blink: { "0%, 100%": { opacity: "1" }, "50%": { opacity: "0" } },
      },
      animation: {
        blink: "blink 1.2s steps(1) infinite",
      },
      boxShadow: {
        // Hard offset shadow for pixel-style elements.
        pixel: "4px 4px 0 0 #1F1B18",
        // Soft shadow for cards.
        card: "0 1px 2px rgba(31,27,24,0.04), 0 16px 40px -16px rgba(31,27,24,0.18)",
      },
    },
  },
  plugins: [],
};
