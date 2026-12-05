/** @type {import('tailwindcss').Config} */

// Kagaoan Dental design system v1 — "Clean and clinical" (2b).
// Clinic teal is the only brand colour; status colours come as text / background / line sets.
// Every text pairing used here meets WCAG 2.1 AA.
const success = { DEFAULT: '#1A6B3E', light: '#EDF8F1', line: '#A6D9BC', dark: '#14532D' };
const warning = { DEFAULT: '#7A4A00', light: '#FEF6E7', line: '#F2D49B', dark: '#5C3800' };
const danger  = { DEFAULT: '#B42318', light: '#FDEEED', line: '#F4B8B2', dark: '#912018' };
const info    = { DEFAULT: '#0A6352', light: '#EEF7F4', line: '#AEDFD2', dark: '#084C3F' };

// Neutral scale (system grays). Overrides Tailwind's slate/gray so existing classes follow it.
const gray = {
  50:  '#F5F7F9',   // Gray 25: page, table head
  100: '#EAECF0',   // row dividers
  200: '#D9DEE3',   // card borders
  300: '#C4CAD3',
  400: '#868FA0',   // input borders (3.2:1)
  500: '#475467',   // secondary text (7.6:1)
  600: '#475467',
  700: '#344054',   // neutral badge text
  800: '#1D2939',
  900: '#101828',   // ink
};

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0A6352',   // clinic teal · 7.2:1 on white
          light: '#084C3F',     // legacy name, used as the hover shade (800)
          hover: '#084C3F',
          dark: '#063D32',      // 900 · pressed
          50:  '#EEF7F4',
          100: '#D4ECE5',
          200: '#AEDFD2',
          500: '#1D7F6C',       // icons, charts
          600: '#084C3F',
          700: '#063D32',
        },
        slate: gray,
        gray,
        // Status palettes: Tailwind's red/green/emerald/amber/orange/blue map onto the
        // system sets so existing status classes follow it.
        red:     { 50: danger.light, 100: danger.light, 200: danger.line, 300: danger.line, 400: '#C0362C', 500: '#C0362C', 600: danger.DEFAULT, 700: danger.dark, 800: danger.dark },
        green:   { 50: success.light, 100: success.light, 200: success.line, 300: success.line, 400: '#2E8B57', 500: success.DEFAULT, 600: success.DEFAULT, 700: success.DEFAULT, 800: success.dark },
        emerald: { 50: success.light, 100: success.light, 200: success.line, 300: success.line, 400: '#2E8B57', 500: success.DEFAULT, 600: success.DEFAULT, 700: success.DEFAULT, 800: success.dark },
        amber:   { 50: warning.light, 100: warning.light, 200: warning.line, 300: warning.line, 400: '#B76E00', 500: '#B76E00', 600: warning.DEFAULT, 700: warning.DEFAULT, 800: warning.dark },
        orange:  { 50: warning.light, 100: warning.light, 200: warning.line, 300: warning.line, 400: '#B76E00', 500: '#B76E00', 600: warning.DEFAULT, 700: warning.DEFAULT, 800: warning.dark },
        blue:    { 50: info.light, 100: '#D4ECE5', 200: info.line, 300: info.line, 400: '#1D7F6C', 500: '#1D7F6C', 600: info.DEFAULT, 700: info.DEFAULT, 800: info.dark },
        bg: '#F5F7F9',
        surface: '#FFFFFF',
        border: '#D9DEE3',
        divider: '#EAECF0',
        text: {
          primary: '#101828',
          secondary: '#475467',
        },
        success,
        warning,
        danger,
        info,
        // Dental chart groups (each state also carries a letter code)
        tooth: {
          treat: '#C0362C',     // needs treatment: C, RF
          restored: '#1F5FAD',  // F, Cr, RC, V, Br, Im
          absent: '#667085',    // M dashed, X crossed
        },
      },
      fontFamily: {
        sans:    ['"IBM Plex Sans"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        display: ['"IBM Plex Sans"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        mono:    ['"IBM Plex Mono"', 'ui-monospace', 'Consolas', 'monospace'],
      },
      // Type scale: nothing under 14px; patient body text is 17px (text-lg).
      fontSize: {
        xs:   ['0.875rem', { lineHeight: '1.25rem' }],    // 14 caption (minimum)
        sm:   ['0.9375rem', { lineHeight: '1.375rem' }],  // 15 body small / label
        base: ['1rem', { lineHeight: '1.5rem' }],         // 16 body
        lg:   ['1.0625rem', { lineHeight: '1.625rem' }],  // 17 body large / heading 3
        xl:   ['1.25rem', { lineHeight: '1.75rem' }],     // 20 heading 2
        '2xl': ['1.5rem', { lineHeight: '2rem' }],        // 24 heading 1
        '3xl': ['2rem', { lineHeight: '2.5rem' }],        // 32 display
      },
      // Two weights (400, 600) plus 500 for nav and table cells.
      fontWeight: {
        bold: '600',
        extrabold: '600',
      },
      borderRadius: {
        xs:    '4px',    // checkbox
        sm:    '6px',    // badge, tooth focus
        md:    '8px',    // button, input
        lg:    '8px',
        xl:    '12px',   // card, table
        '2xl': '16px',   // modal, sheet
        '3xl': '16px',
      },
      boxShadow: {
        // Level 0: tables and plain surfaces use a 1px border, no shadow.
        // Cards keep the original soft shadow, deepening on hover.
        'card':       '0 1px 3px rgba(15,23,42,0.06), 0 4px 16px rgba(15,23,42,0.06)',
        'card-hover': '0 4px 20px rgba(10,99,82,0.12), 0 1px 4px rgba(15,23,42,0.08)',
        'sidebar':    'none',
        'btn':        'none',
        'sm':         '0 1px 2px rgba(16,24,40,0.05)',
        // Level 1: menus, date pop-over, toasts.
        'md':         '0 8px 16px -4px rgba(16,24,40,0.12), 0 2px 4px rgba(16,24,40,0.06)',
        'lg':         '0 8px 16px -4px rgba(16,24,40,0.12), 0 2px 4px rgba(16,24,40,0.06)',
        // Level 2: modals.
        'xl':         '0 20px 40px -8px rgba(16,24,40,0.18), 0 4px 8px rgba(16,24,40,0.06)',
        '2xl':        '0 20px 40px -8px rgba(16,24,40,0.18), 0 4px 8px rgba(16,24,40,0.06)',
        'modal':      '0 20px 40px -8px rgba(16,24,40,0.18), 0 4px 8px rgba(16,24,40,0.06)',
      },
      // Motion: 150ms ease-out, colour and opacity only.
      keyframes: {
        pop: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInLeft: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.55' },
        },
        pulse_dot: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.4' },
        },
        // New or changed row: soft green tint that fades into the row's own background.
        flash: {
          '0%, 30%': { backgroundColor: '#EDF8F1', boxShadow: '0 0 0 2px #A6D9BC' },
        },
      },
      animation: {
        'pop':           'pop 150ms ease-out both',
        'fade-up':       'fadeUp 150ms ease-out',
        'fade-in':       'fadeIn 150ms ease-out',
        'slide-in-left': 'slideInLeft 150ms ease-out',
        'shimmer':       'shimmer 1.2s ease-in-out infinite',
        'pulse-dot':     'pulse_dot 2s ease-in-out infinite',
        'flash':         'flash 1.8s ease-out',
      },
      transitionDuration: {
        DEFAULT: '150ms',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
