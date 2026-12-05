import { useCallback, useEffect, useState } from 'react';

// After a form fails validation, bring the first error into view:
// scroll to it, put the cursor in its field, and give every field with an
// error a short red tint (input-invalid-flash in index.css).
// Usage: const reveal = useRevealErrors(); ... setErrors(errs); reveal(errs);
export default function useRevealErrors() {
    const [tick, setTick] = useState(0);

    const reveal = useCallback((errors) => {
        if (errors && Object.values(errors).some(Boolean)) setTick((t) => t + 1);
    }, []);

    useEffect(() => {
        if (tick === 0) return;
        const messages = document.querySelectorAll('.form-error');
        if (messages.length === 0) return;

        messages.forEach((message) => {
            message.parentElement?.querySelectorAll('input, select, textarea').forEach((field) => {
                field.classList.remove('input-invalid-flash');
                void field.offsetWidth; // restart the tint when the same field fails again
                field.classList.add('input-invalid-flash');
            });
        });

        const first = messages[0].parentElement;
        if (!first) return;
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        first.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
        first.querySelector('input, select, textarea')?.focus({ preventScroll: true });
    }, [tick]);

    return reveal;
}
