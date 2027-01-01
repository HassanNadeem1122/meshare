const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { Sha256, hashBlob, fingerprint } = require('../public/sha256.js');

const real = (...parts) => parts.reduce((sum, p) => sum.update(p), crypto.createHash('sha256')).digest('hex');

test('every length around a block gives what Node gives', () => {
  for (let n = 0; n <= 260; n++) {
    const bytes = crypto.randomBytes(n);
    assert.equal(new Sha256().update(bytes).hex(), real(bytes), `${n} bytes`);
  }
});

test('it does not matter how the bytes are cut up', () => {
  const bytes = crypto.randomBytes(5000);
  for (const step of [1, 7, 63, 64, 65, 129, 4999]) {
    const sum = new Sha256();
    for (let at = 0; at < bytes.length; at += step) sum.update(bytes.subarray(at, at + step));
    assert.equal(sum.hex(), real(bytes), `parts of ${step}`);
  }
});

test('the length is still right past 512 MB, where the bits need more than 32', () => {
  const part = Buffer.alloc(1024 * 1024, 'meshare');
  const sum = new Sha256();
  // Counting is what can go wrong here, so skip the work for the first 600 MB.
  sum.length = 600 * part.length;
  sum.update(part);
  const end = Buffer.alloc(64);
  end[0] = 0x80;
  end.writeBigUInt64BE(BigInt(601 * part.length) * 8n, 56);
  const raw = new Sha256();
  raw.update(part).update(end);
  assert.equal(sum.hex(), Array.from(raw.state, n => (n >>> 0).toString(16).padStart(8, '0')).join(''));
});

test('a big file goes through in parts, and a small one gets the same answer', async () => {
  const small = crypto.randomBytes(3 * 1024 * 1024 + 5), big = Buffer.alloc(65 * 1024 * 1024, small);
  assert.equal(await hashBlob(new Blob([small])), real(small));
  const seen = [];
  assert.equal(await hashBlob(new Blob([big]), part => seen.push(part)), real(big));
  assert.ok(seen.length > 10);
  assert.equal(seen.at(-1), 1);
  assert.equal(await hashBlob(new Blob([])), real(''));
});

test('with a password the fingerprint does not show which file it is', () => {
  const file = real('file'), password = real('secret');
  assert.equal(fingerprint(file, null), file);
  assert.equal(fingerprint(file, password), real(`${password}:${file}`));
  assert.notEqual(fingerprint(file, password), fingerprint(file, real('other')));
});
