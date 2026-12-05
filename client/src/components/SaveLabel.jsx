import { Check } from 'lucide-react';

// Button content for save actions: a small spinner while saving and a brief
// "Saved" check afterwards (use useSavedFlash), otherwise the normal label.
export default function SaveLabel({ saving, saved, idle, busy = 'Saving…', done = 'Saved' }) {
    if (saving) {
        return (
            <>
                <span
                    className="h-4 w-4 shrink-0 rounded-full border-2 border-current border-t-transparent animate-spin"
                    aria-hidden="true"
                />
                <span>{busy}</span>
            </>
        );
    }
    if (saved) {
        return (
            <span className="inline-flex items-center gap-2 animate-fade-in" role="status">
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                {done}
            </span>
        );
    }
    return idle;
}
