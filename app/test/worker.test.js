const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

// Node 18 has this only as a module.
globalThis.crypto ??= require('node:crypto').webcrypto;

// The Worker is a module without a package.json that says so, so Node gets it as a URL.
const source = fs.readFileSync(path.join(__dirname, '..', 'src', 'worker.js'));
const worker = import(`data:text/javascript;base64,${source.toString('base64')}`);

const HASH = 'a1'.repeat(32);

function registry() {
  const kv = new Map();
  const env = {
    SHARES: { get: async k => kv.get(k) ?? null, put: async (k, v) => { kv.set(k, v); } },
    RATE_LIMITER: { idFromName: n => n, get: () => ({ fetch: async () => new Response('{"allowed":true}') }) }
  };
  const call = async (method, url, body) => {
    const request = new Request(`https://example.test${url}`, { method, body: body && JSON.stringify(body) });
    const res = await (await worker).default.fetch(request, env);
    return { status: res.status, body: await res.json() };
  };
  return { kv, call };
}

const file = more => ({ fileName: 'photo.jpg', size: 12, name: 'beach', ...more });

test('the fingerprint comes back to whoever opens the link', async () => {
  const { call } = registry();
  assert.equal((await call('POST', '/api/shares', file({ sha256: HASH }))).status, 201);
  assert.equal((await call('GET', '/api/shares/beach')).body.sha256, HASH);
});

test('senders and links from before still work', async () => {
  const { call, kv } = registry();
  assert.equal((await call('POST', '/api/shares', file())).status, 201);
  const old = JSON.parse(kv.get('meta/beach'));
  delete old.sha256;
  kv.set('meta/beach', JSON.stringify(old));
  const r = await call('GET', '/api/shares/beach');
  assert.equal(r.status, 200);
  assert.equal(r.body.sha256, null);
});

test('a broken fingerprint is refused, and nothing is registered', async () => {
  const { call, kv } = registry();
  for (const sha256 of ['abc', HASH.toUpperCase(), `${HASH}\n`, 7, [HASH], { a: 1 }]) {
    assert.equal((await call('POST', '/api/shares', file({ sha256 }))).status, 400, String(sha256));
  }
  assert.equal(kv.size, 0);
});

test('nobody can change the fingerprint of a link that works', async () => {
  const { call } = registry();
  await call('POST', '/api/shares', file({ sha256: HASH }));
  assert.equal((await call('POST', '/api/shares', file({ sha256: 'b2'.repeat(32) }))).status, 409);
  assert.equal((await call('GET', '/api/shares/beach')).body.sha256, HASH);
});

test('the owner token and the password stay with the registry', async () => {
  const { call } = registry();
  await call('POST', '/api/shares', file({ sha256: HASH, passwordHash: 'c3'.repeat(32) }));
  const { body } = await call('GET', '/api/shares/beach');
  assert.equal(body.hasPassword, true);
  assert.ok(!JSON.stringify(body).includes('c3c3'));
  assert.equal(body.ownerToken, undefined);
});
