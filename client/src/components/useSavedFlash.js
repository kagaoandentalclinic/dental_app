import { useCallback, useEffect, useRef, useState } from 'react';

// Shows a short "Saved" confirmation after a successful save.
// Call flash() (optionally with a key, for screens with several save buttons).
export default function useSavedFlash(duration = 1600) {
    const [savedKey, setSavedKey] = useState(null);
    const timer = useRef(null);

    const flash = useCallback((key = true) => {
        clearTimeout(timer.current);
        setSavedKey(key);
        timer.current = setTimeout(() => setSavedKey(null), duration);
    }, [duration]);

    useEffect(() => () => clearTimeout(timer.current), []);

    const isSaved = useCallback((key = true) => savedKey === key, [savedKey]);
    return { flash, isSaved };
}
