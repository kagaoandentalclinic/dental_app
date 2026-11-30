import { useRef } from 'react';
import useDialogFocus from './useDialogFocus';

// Accessible wrapper for hand-built pop-ups: announces a dialog, keeps Tab inside it,
// closes on Escape and returns focus to the opener. Mount it only while the pop-up is open.
export default function DialogOverlay({ label, onClose, children, ...props }) {
    const ref = useRef(null);
    useDialogFocus(true, ref, onClose);

    return (
        <div ref={ref} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1} {...props}>
            {children}
        </div>
    );
}
