const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { spawn } = require('node:child_process');

const CLI = path.join(__dirname, '..', 'cli.js');

// Starts a share and resolves with the port of the seeder page.
function share(t) {
  const child = spawn(process.execPath, ['-r', path.join(__dirname, 'offline.js'), CLI, __filename, '--no-open']);
  t.after(() => child.kill());
  return new Promise((resolve, reject) => {
    let out = '';
    child.stdout.on('data', d => {
      out += d;
      const m = out.match(/localhost:(\d+)\/_seeder/);
      if (m) resolve(Number(m[1]));
    });
    child.on('exit', () => reject(new Error(`the CLI stopped: ${out}`)));
  });
}

function get(port, url, headers = {}) {
  return new Promise((resolve, reject) => {
    http.get({ host: '127.0.0.1', port, path: url, headers }, res => {
      const parts = [];
      res.on('data', d => parts.push(d));
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(parts) }));
    }).on('error', reject);
  });
}

test('the seeder tab gets its page, the details and the file', async t => {
  const port = await share(t);
  const page = await get(port, '/_seeder', { Host: `localhost:${port}` });
  assert.equal(page.status, 200);
  assert.match(page.headers['content-type'], /text\/html/);
  assert.equal(JSON.parse((await get(port, '/_meta')).body).name, path.basename(__filename));
  assert.deepEqual((await get(port, '/_file')).body, fs.readFileSync(__filename));
});

test('another site gets nothing it can read', async t => {
  const port = await share(t);
  for (const url of ['/_meta', '/_file', '/_status', '/nope']) {
    const r = await get(port, url, { Origin: 'https://example.com' });
    assert.equal(r.headers['access-control-allow-origin'], undefined, url);
  }
  const r = await get(port, '/_file', { Host: `example.com:${port}` });
  assert.equal(r.status, 403);
});
