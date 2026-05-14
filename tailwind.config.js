/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        bg: '#F5F6FA',
        card: '#FFFFFF',
        'hero-start': '#1A3A6B',
        'hero-end': '#2E6BE6',
        primary: '#0D1117',
        secondary: '#6B7280',
        safe: '#22C55E',
        'safe-bg': '#F0FDF4',
        caution: '#F59E0B',
        'caution-bg': '#FFFBEB',
        danger: '#EF4444',
        'danger-bg': '#FEF2F2',
        border: '#E5E7EB',
      },
      fontFamily: {
        display: ['System'], // Native system fonts
        body: ['System'],
      },
    },
  },
  plugins: [],
};
