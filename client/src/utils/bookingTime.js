// Shared labels for the booking date and time picker.
export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

// 'YYYY-MM-DD' → Date at local noon (avoids timezone day shifts), or null.
export function parseDateText(text) {
    return /^\d{4}-\d{2}-\d{2}$/.test(text || '') ? new Date(`${text}T12:00:00`) : null;
}

export function toDateText(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

// 'HH:MM' → '9:30 AM'
export function formatSlotLabel(slot) {
    const [h, m] = String(slot || '').split(':').map(Number);
    if (!Number.isFinite(h)) return slot;
    return `${h % 12 || 12}:${String(m || 0).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
}

// 'YYYY-MM-DD' → 'Wednesday, December 9'
export function formatLongDate(text) {
    const date = parseDateText(text);
    if (!date) return '';
    return `${DAY_NAMES[date.getDay()]}, ${date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}`;
}
