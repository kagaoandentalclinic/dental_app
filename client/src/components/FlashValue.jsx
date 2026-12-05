import { useState } from 'react';

// Shows a figure and briefly tints it when the number changes after the first
// render: green when it moved the good way, amber otherwise.
// goodWhen: 'up' (e.g. amount paid) or 'down' (e.g. balance still owed).
export default function FlashValue({ value, goodWhen = 'up', children, className = '' }) {
    const [previous, setPrevious] = useState(value);
    const [change, setChange] = useState({ count: 0, tone: null });

    // Compare with the last value during render (React's pattern for reacting
    // to a prop change) so the tint starts on the same frame as the new number.
    if (value !== previous) {
        const wentUp = Number(value) > Number(previous);
        const good = goodWhen === 'up' ? wentUp : !wentUp;
        setPrevious(value);
        setChange((c) => ({ count: c.count + 1, tone: good ? 'good' : 'warn' }));
    }

    const flashClass = change.tone ? `value-flash-${change.tone}` : '';
    return (
        // A new key restarts the tint each time the value changes.
        <span key={change.count} className={`inline-block ${flashClass} ${className}`.trim()}>
            {children ?? value}
        </span>
    );
}
