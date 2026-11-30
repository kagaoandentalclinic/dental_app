import { useEffect, useRef } from 'react';
import { animate, useReducedMotion } from 'framer-motion';

// Counts a number up from its previous value. Non-numeric values render as-is.
export default function CountUp({ value, duration = 0.8, className }) {
    const ref = useRef(null);
    const previous = useRef(0);
    const reduceMotion = useReducedMotion();
    const target = Number(value);
    const isNumber = value !== null && value !== '' && Number.isFinite(target);

    useEffect(() => {
        const node = ref.current;
        if (!node || !isNumber) return undefined;

        const from = previous.current;
        previous.current = target;
        if (reduceMotion || from === target) {
            node.textContent = target.toLocaleString('en-PH');
            return undefined;
        }

        const controls = animate(from, target, {
            duration,
            ease: [0.22, 1, 0.36, 1],
            onUpdate: (latest) => {
                node.textContent = Math.round(latest).toLocaleString('en-PH');
            },
        });
        return () => controls.stop();
    }, [target, isNumber, duration, reduceMotion]);

    if (!isNumber) return <span className={className}>{value ?? '0'}</span>;
    return <span ref={ref} className={className}>0</span>;
}
