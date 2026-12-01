// Design-system colours for places that cannot use Tailwind classes
// (Chart.js options, QR codes). Keep in sync with tailwind.config.js.
export const THEME = {
    primary: '#0A6352',
    primary500: '#1D7F6C',
    primary200: '#AEDFD2',
    ink: '#101828',
    textMuted: '#475467',
    border: '#D9DEE3',
    divider: '#EAECF0',
    success: '#1A6B3E',
    warning: '#B76E00',
    danger: '#B42318',
    restored: '#1F5FAD',
    absent: '#667085',
};

// Categorical series: distinct hues that each hold 3:1 against white.
export const SERIES_COLORS = {
    orthodontics: '#6B3FA0',
    restorations: THEME.restored,
    extractions: THEME.warning,
    cleaning: THEME.primary,
    consultations: '#A33D6E',
    others: THEME.absent,
};
