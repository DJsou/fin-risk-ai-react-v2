/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // ---- Fin Risk AI palette: green + white, gold reserved for buttons and the logo mark ----
        forest: { DEFAULT: '#073326', dark: '#052A1E', mid: '#0B4A36' },
        navy: { DEFAULT: '#073326', dark: '#0B4A36' },
        paper: '#F3FAF6',
        fg: '#0A2E22',
        // green scale (every existing brand-* / emerald-* / accent-* class keeps working)
        brand: { 950: '#052A1E', 900: '#073326', 800: '#0B4A36', 700: '#0F6347', 600: '#138059', 500: '#1A9B6C', 400: '#34B887', 300: '#7ED4AE', 100: '#DDF3E8', 50: '#F3FAF6' },
        ink: { 950: '#052A1E', 900: '#073326', 800: '#0B4A36' },
        emerald: { DEFAULT: '#1A9B6C', 50: '#F3FAF6', 100: '#DDF3E8', 200: '#BDE8D3', 300: '#7ED4AE', 400: '#34B887', 500: '#1A9B6C', 600: '#138059', 700: '#0F6347', 800: '#0B4A36', 900: '#073326' },
        neon: '#34B887',
        gold: { DEFAULT: '#D4A537', light: '#F3D27A', hover: '#C0922B', text: '#8A641B', tint: '#F7EBC8', on: '#2A1D04' },
        accent: { 300: '#8FE0BC', 400: '#4CC794', 500: '#2DB27C', 600: '#1A9B6C' },
      },
      fontFamily: {
        // Inter for English + French, Cairo for Arabic. The active family is switched by html[lang] in warm.css.
        sans: ['var(--f-body)'],
        arabic: ['Cairo', 'Inter', 'system-ui', 'sans-serif'],
      },
      // warm home palette, also usable as Tailwind classes (bg-gold, bg-warm-bg, text-gold-text ...)
      boxShadow: {
        glow: '0 0 60px -10px rgba(26,155,108,.5)',
        accent: '0 10px 26px -8px rgba(212,165,55,.55)',
        neon: '0 0 0 1px rgba(52,184,135,.35), 0 0 38px -6px rgba(52,184,135,.5)',
        float: '0 30px 80px -24px rgba(5,42,30,.55)',
        card: '0 1px 2px rgba(5,42,30,.06), 0 14px 40px -12px rgba(5,42,30,.18)',
      },
      backgroundImage: { 'accent-grad': 'linear-gradient(180deg,#E6BD55 0%,#D4A537 100%)' },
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
