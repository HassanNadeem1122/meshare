const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');

const CLI = path.join(__dirname, '..', 'cli.js');
const sha256 = data => crypto.createHash('sha256').update(data).digest('hex');

// Starts a share and resolves with what the registry was sent.
function registered(t, ...args) {
  const child = spawn(process.execPath, ['-r', path.join(__dirname, 'registry.js'), CLI, __filename, '--no-open', ...args]);
  t.after(() => child.kill());
  return new Promise((resolve, reject) => {
    let out = '';
    child.stderr.on('data', d => {
      out += d;
      const m = out.match(/^sent (.*)\n/m);
      if (m) resolve(JSON.parse(m[1]));
    });
    child.on('exit', () => reject(new Error(`the CLI stopped: ${out}`)));
  });
}

test('the registry gets the fingerprint of the file', async t => {
  assert.equal((await registered(t)).sha256, sha256(fs.readFileSync(__filename)));
});

test('with a password it is mixed with that, the way the website expects', async t => {
  const body = await registered(t, '--password', 'secret');
  assert.equal(body.sha256, sha256(`${sha256('secret')}:${sha256(fs.readFileSync(__filename))}`));
});
