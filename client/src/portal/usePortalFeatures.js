import { useEffect, useState } from 'react';
import portalClient from '../api/portalClient';

const OFF = { signupEnabled: false, appointmentsEnabled: false };

// Loaded once per page load and shared by every portal screen.
let cachedFeatures = null;
let pending = null;

function loadPortalFeatures() {
    if (!pending) {
        pending = portalClient.get('/portal/features')
            .then((res) => ({ ...OFF, ...res.data }))
            .catch(() => OFF)
            .then((features) => {
                cachedFeatures = features;
                return features;
            });
    }
    return pending;
}

// Returns { signupEnabled, appointmentsEnabled }, or null while loading.
export default function usePortalFeatures() {
    const [features, setFeatures] = useState(cachedFeatures);

    useEffect(() => {
        let active = true;
        if (!cachedFeatures) {
            loadPortalFeatures().then((loaded) => { if (active) setFeatures(loaded); });
        }
        return () => { active = false; };
    }, []);

    return features;
}
