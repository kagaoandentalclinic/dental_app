import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import client from '../api/client';

// Admin-controlled feature switches (Settings → Features). Both default to OFF.
const DEFAULT_FLAGS = { portalSignup: false, appointments: false };

const FeatureFlagsContext = createContext({
    flags: DEFAULT_FLAGS,
    loaded: false,
    setFlags: () => {},
    refresh: async () => {},
});

export function FeatureFlagsProvider({ children }) {
    const [flags, setFlags] = useState(DEFAULT_FLAGS);
    const [loaded, setLoaded] = useState(false);

    const refresh = useCallback(async () => {
        try {
            const res = await client.get('/settings/features');
            setFlags({ ...DEFAULT_FLAGS, ...res.data });
        } catch {
            // Keep the safe defaults (everything off) if the request fails.
        } finally {
            setLoaded(true);
        }
    }, []);

    useEffect(() => { refresh(); }, [refresh]);

    return (
        <FeatureFlagsContext.Provider value={{ flags, loaded, setFlags, refresh }}>
            {children}
        </FeatureFlagsContext.Provider>
    );
}

export function useFeatureFlags() {
    return useContext(FeatureFlagsContext);
}
