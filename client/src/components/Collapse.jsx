import { motion, AnimatePresence } from 'framer-motion';

// Smoothly expands/collapses its children when `open` changes.
export default function Collapse({ open, children, className = '' }) {
    return (
        <AnimatePresence initial={false}>
            {open && (
                <motion.div
                    key="collapse"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    style={{ overflow: 'hidden' }}
                    className={className}
                >
                    {children}
                </motion.div>
            )}
        </AnimatePresence>
    );
}
