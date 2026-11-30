import { useOutlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

// Fades and lifts the routed page in when the URL path changes.
// Keyed on the pathname only, so query-string changes (e.g. patient tabs) don't re-run it.
export default function PageTransition() {
    const location = useLocation();
    const outlet = useOutlet();

    return (
        <AnimatePresence mode="wait" initial={false}>
            <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
                {outlet}
            </motion.div>
        </AnimatePresence>
    );
}
