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
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
            >
                {outlet}
            </motion.div>
        </AnimatePresence>
    );
}
