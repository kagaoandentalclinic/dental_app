// Admin-controlled feature switches stored on clinic_settings.
// Both default to OFF; a missing settings row or column also means OFF.
const pool = require('../db/pool');

const FEATURES = {
    portalSignup: {
        column: 'portal_signup_enabled',
        disabledMessage: 'Online sign-up is currently unavailable. Please contact the clinic for portal access.',
    },
    appointments: {
        column: 'appointments_enabled',
        disabledMessage: 'The appointment module is currently turned off.',
    },
};

async function getFeatureFlags(db = pool) {
    const result = await db.query(
        `SELECT portal_signup_enabled, appointments_enabled
         FROM clinic_settings
         ORDER BY id
         LIMIT 1`
    );
    const row = result.rows[0] || {};
    return {
        portalSignup: row.portal_signup_enabled === true,
        appointments: row.appointments_enabled === true,
    };
}

async function isFeatureEnabled(feature, db = pool) {
    const flags = await getFeatureFlags(db);
    return flags[feature] === true;
}

// Express middleware: 403 when the feature is switched off.
function requireFeature(feature) {
    const config = FEATURES[feature];
    if (!config) throw new Error(`Unknown feature: ${feature}`);

    return async (req, res, next) => {
        try {
            if (await isFeatureEnabled(feature)) return next();
            return res.status(403).json({ error: config.disabledMessage, feature, disabled: true });
        } catch (err) {
            return next(err);
        }
    };
}

module.exports = {
    FEATURES,
    getFeatureFlags,
    isFeatureEnabled,
    requireFeature,
};
