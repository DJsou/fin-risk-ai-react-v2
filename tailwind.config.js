/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // ---- Approved Fin Risk AI palette (exact values) ----
        navy: { DEFAULT: '#061A33', dark: '#0B2547' },   // Deep Navy / Dark Blue
        emerald: '#00D6A0',                                // Emerald
        neon: '#20E6CF',                                   // Neon Teal
        paper: '#F4F8FC',                                  // Light Background
        fg: '#142B46',                                     // Text on light surfaces
        // ---- Legacy scales kept so every existing class keeps working; remapped onto the palette ----
        // 950/900 = navy, 800 = navy lift, 700/600 = emerald shades for text on light (WCAG), 500 = emerald, 400 = neon teal, 100/50 = light tints
        brand: { 950: '#061A33', 900: '#0B2547', 800: '#12335F', 700: '#008F6B', 600: '#00B88C', 500: '#00D6A0', 400: '#20E6CF', 300: '#7DF3E4', 100: '#D9F7F1', 50: '#F4F8FC' },
        ink: { 950: '#061A33', 900: '#0B2547', 800: '#10305A' },
        gold: { DEFAULT: '#C79A3F', hover: '#B98A2E', text: '#8A641B', tint: '#F5EBD2' },
        warm: { bg: '#FBF8F3', sand: '#F3EDE1', line: '#E8E0D1', ink: '#1B1812', night: '#121722' },
        accent: { 300: '#7DF3E4', 400: '#20E6CF', 500: '#00D6A0', 600: '#00B88C' },
      },
      fontFamily: { sans: ['Inter', 'Noto Sans Arabic', 'IBM Plex Sans Arabic', 'system-ui', 'sans-serif'], arabic: ['IBM Plex Sans Arabic', 'Noto Sans Arabic', 'Inter', 'system-ui', 'sans-serif'] },
      // warm home palette, also usable as Tailwind classes (bg-gold, bg-warm-bg, text-gold-text ...)
      boxShadow: {
        glow: '0 0 60px -10px rgba(0,214,160,.55)',
        accent: '0 10px 30px -8px rgba(0,214,160,.55)',
        neon: '0 0 0 1px rgba(32,230,207,.35), 0 0 38px -6px rgba(32,230,207,.5)',
        float: '0 30px 80px -24px rgba(6,26,51,.55)',
        card: '0 1px 2px rgba(4,13,28,.06), 0 14px 40px -12px rgba(4,13,28,.2)',
      },
      backgroundImage: { 'accent-grad': 'linear-gradient(180deg,#20E6CF 0%,#00D6A0 100%)' },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        pulseGlow: { '0%,100%': { opacity: '.55' }, '50%': { opacity: '1' } },
        orbit: { to: { transform: 'rotate(360deg)' } },
        shimmer: { to: { backgroundPosition: '-200% 0' } },
        aurora: { '0%,100%': { transform: 'translate3d(0,0,0) scale(1)' }, '50%': { transform: 'translate3d(4%,-3%,0) scale(1.12)' } },
        beam: { '0%': { transform: 'translateX(-120%)' }, '100%': { transform: 'translateX(220%)' } },
        loaderBar: { '0%': { transform: 'scaleX(0)' }, '100%': { transform: 'scaleX(1)' } },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        glow: 'pulseGlow 3.5s ease-in-out infinite',
        orbit: 'orbit 28s linear infinite',
        shimmer: 'shimmer 3s linear infinite',
        aurora: 'aurora 16s ease-in-out infinite',
        'aurora-slow': 'aurora 24s ease-in-out infinite reverse',
        beam: 'beam 9s ease-in-out infinite',
        loader: 'loaderBar 1.1s cubic-bezier(.65,0,.35,1) forwards',
      },
    },
  },
  plugins: [],
};
