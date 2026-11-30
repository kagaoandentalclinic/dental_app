import { useEffect, useLayoutEffect, useRef } from 'react';

const FOCUSABLE = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled]):not([type="hidden"])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
].join(',');

// Dialog keyboard behaviour: Escape closes, Tab stays inside the dialog,
// focus moves into it on open and returns to the opener on close.
export default function useDialogFocus(isOpen, containerRef, onClose) {
    // Callers often pass an inline onClose; keep the latest without re-running the effect.
    const onCloseRef = useRef(onClose);
    useLayoutEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    useEffect(() => {
        if (!isOpen) return undefined;

        const opener = document.activeElement;
        const frame = requestAnimationFrame(() => {
            const container = containerRef.current;
            if (!container || container.contains(document.activeElement)) return;
            // Prefer the first control in the body over the header's close button.
            const body = container.querySelector('[data-dialog-body]');
            const first = body?.querySelector(FOCUSABLE) || container.querySelector(FOCUSABLE);
            (first || container).focus();
        });

        const handleKeyDown = (event) => {
            const container = containerRef.current;
            if (!container) return;
            if (event.key === 'Escape') {
                event.stopPropagation();
                onCloseRef.current?.();
                return;
            }
            if (event.key !== 'Tab') return;

            const items = [...container.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
            if (items.length === 0) {
                event.preventDefault();
                container.focus();
                return;
            }
            const first = items[0];
            const last = items[items.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => {
            cancelAnimationFrame(frame);
            document.removeEventListener('keydown', handleKeyDown);
            if (opener && typeof opener.focus === 'function' && document.contains(opener)) {
                opener.focus();
            }
        };
    }, [isOpen, containerRef]);
}
