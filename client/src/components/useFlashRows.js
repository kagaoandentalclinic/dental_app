import { useCallback, useEffect, useRef, useState } from 'react';

// Gives new or just-changed rows a brief soft green glow (Tailwind animate-flash).
// - track(ids): call after each fetch with every row id; ids not seen before glow.
//   The first call only records the ids, so nothing glows on the initial load.
// - mark(ids): make specific rows glow, for example a row that was just edited.
// - isFlashing(id): use in className.
export default function useFlashRows(duration = 1800) {
    const known = useRef(null);
    const timer = useRef(null);
    const [flashing, setFlashing] = useState(() => new Set());

    const mark = useCallback((ids) => {
        const list = (Array.isArray(ids) ? ids : [ids]).filter((id) => id != null).map(String);
        if (list.length === 0) return;
        clearTimeout(timer.current);
        setFlashing(new Set(list));
        timer.current = setTimeout(() => setFlashing(new Set()), duration);
    }, [duration]);

    // scope: when the list changes context (for example another week), pass a
    // different scope so the new set is recorded without glowing.
    const scopeRef = useRef(undefined);
    const track = useCallback((ids, scope) => {
        const list = ids.map(String);
        if (known.current && scopeRef.current === scope) {
            const added = list.filter((id) => !known.current.has(id));
            if (added.length) mark(added);
        }
        known.current = new Set(list);
        scopeRef.current = scope;
    }, [mark]);

    useEffect(() => () => clearTimeout(timer.current), []);

    const isFlashing = useCallback((id) => flashing.has(String(id)), [flashing]);
    return { track, mark, isFlashing };
}
