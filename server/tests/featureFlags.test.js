const test = require('node:test');
const assert = require('node:assert/strict');

process.env.JWT_SECRET = process.env.JWT_SECRET || 'integration-test-secret';

const pool = require('../db/pool');
const { signAdminToken } = require('../utils/jwt');
const { requireFeature } = require('../utils/featureFlags');
const appointmentsRouter = require('../routes/appointments');
const settingsRouter = require('../routes/settings');
const portalRouter = require('../routes/portal');

// Stub the database: feature flags come from `flags`, the admin is active,
// and any other query returns no rows.
async function withDatabase(flags, fn) {
    const previousQuery = pool.query;
    pool.query = async (sql) => {
        const text = String(sql);
        if (text.includes('portal_signup_enabled')) {
            return { rows: [{ portal_signup_enabled: flags.portalSignup, appointments_enabled: flags.appointments }] };
        }
        if (text.includes('is_active FROM admins')) return { rows: [{ is_active: true }] };
        return { rows: [] };
    };
    try {
        return await fn();
    } finally {
        pool.query = previousQuery;
    }
}

// Runs a whole express router for one request and resolves with the response.
function request(router, { method, url, body = {}, role = 'admin' }) {
    return new Promise((resolve, reject) => {
        const token = signAdminToken({ id: 'admin-1', username: 'admin', role, full_name: 'Admin' });
        const req = {
            method,
            url,
            originalUrl: url,
            headers: { authorization: `Bearer ${token}` },
            body,
            query: {},
            params: {},
            ip: '127.0.0.1',
            get: () => undefined,
        };
        const res = {
            statusCode: 200,
            payload: undefined,
            headers: {},
            status(code) { this.statusCode = code; return this; },
            json(data) { this.payload = data; resolve(this); return this; },
            send(data) { this.payload = data; resolve(this); return this; },
            setHeader(name, value) { this.headers[name] = value; },
            getHeader(name) { return this.headers[name]; },
        };
        router(req, res, (err) => (err ? reject(err) : resolve({ statusCode: 404, payload: 'no route' })));
    });
}

test('requireFeature blocks when the switch is off and continues when on', async () => {
    const middleware = requireFeature('appointments');
    for (const enabled of [false, true]) {
        await withDatabase({ portalSignup: false, appointments: enabled }, async () => {
            const res = {
                statusCode: null,
                payload: null,
                status(code) { this.statusCode = code; return this; },
                json(data) { this.payload = data; return this; },
            };
            let nextCalled = false;
            await middleware({}, res, () => { nextCalled = true; });
            assert.equal(nextCalled, enabled);
            assert.equal(res.statusCode, enabled ? null : 403);
        });
    }
});

test('appointment calendar API is blocked while the module is off', async () => {
    await withDatabase({ portalSignup: false, appointments: false }, async () => {
        const res = await request(appointmentsRouter, { method: 'GET', url: '/staff' });
        assert.equal(res.statusCode, 403);
        assert.equal(res.payload.feature, 'appointments');
    });
});

test('appointment requests and the bell stay available while the module is off', async () => {
    await withDatabase({ portalSignup: false, appointments: false }, async () => {
        const requests = await request(appointmentsRouter, { method: 'GET', url: '/requests' });
        assert.equal(requests.statusCode, 200);
        assert.deepEqual(requests.payload, []);

        const notifications = await request(appointmentsRouter, { method: 'GET', url: '/notifications' });
        assert.equal(notifications.statusCode, 200);
    });
});

test('appointment calendar API works when the module is on', async () => {
    await withDatabase({ portalSignup: false, appointments: true }, async () => {
        const res = await request(appointmentsRouter, { method: 'GET', url: '/staff' });
        assert.equal(res.statusCode, 200);
    });
});

test('only admins can change feature switches', async () => {
    await withDatabase({ portalSignup: false, appointments: false }, async () => {
        for (const role of ['dentist', 'hygienist', 'receptionist']) {
            const res = await request(settingsRouter, { method: 'PUT', url: '/features', body: { appointments: true }, role });
            assert.equal(res.statusCode, 403, role);
        }
        const invalid = await request(settingsRouter, { method: 'PUT', url: '/features', body: { appointments: 'yes' } });
        assert.equal(invalid.statusCode, 400);
    });
});

test('any signed-in staff member can read feature switches', async () => {
    await withDatabase({ portalSignup: true, appointments: false }, async () => {
        const res = await request(settingsRouter, { method: 'GET', url: '/features', role: 'receptionist' });
        assert.equal(res.statusCode, 200);
        assert.deepEqual(res.payload, { portalSignup: true, appointments: false });
    });
});

test('portal sign-up and booking are blocked when switched off', async () => {
    await withDatabase({ portalSignup: false, appointments: false }, async () => {
        const features = await request(portalRouter, { method: 'GET', url: '/features' });
        assert.deepEqual(features.payload, { signupEnabled: false, appointmentsEnabled: false });

        const register = await request(portalRouter, { method: 'POST', url: '/register', body: {} });
        assert.equal(register.statusCode, 403);
        assert.equal(register.payload.feature, 'portalSignup');

        const book = await request(portalRouter, { method: 'POST', url: '/book', body: {} });
        assert.equal(book.statusCode, 403);
        assert.equal(book.payload.feature, 'appointments');
    });
});

test('portal sign-up reaches validation when switched on', async () => {
    await withDatabase({ portalSignup: true, appointments: true }, async () => {
        const register = await request(portalRouter, { method: 'POST', url: '/register', body: {} });
        assert.equal(register.statusCode, 400);
    });
});
