const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const CLI = path.join(__dirname, '..', 'cli.js');
const run = (...args) => spawnSync(process.execPath, ['-r', path.join(__dirname, 'offline.js'), CLI, ...args], { encoding: 'utf8', timeout: 5000 });

test('--help prints the usage and succeeds', () => {
  for (const flag of ['--help', '-h']) {
    const r = run(flag);
    assert.equal(r.status, 0);
    assert.match(r.stdout, /^usage: meshare <file>/);
  }
});

test('--version prints the version in package.json', () => {
  const r = run('--version');
  assert.equal(r.status, 0);
  assert.equal(r.stdout.trim(), require('../package.json').version);
});

test('no arguments is an error', () => {
  const r = run();
  assert.equal(r.status, 1);
  assert.match(r.stderr, /^usage:/);
});

test('a misspelled flag stops the share', () => {
  const r = run(__filename, '--pasword', 'secret');
  assert.equal(r.status, 1);
  assert.match(r.stderr, /unknown option --pasword/);
  assert.doesNotMatch(r.stdout, /link/);
});

test('a flag without its value stops the share', () => {
  for (const args of [['--password'], ['--password', '--no-open'], ['--password', '']]) {
    const r = run(__filename, ...args);
    assert.equal(r.status, 1, args.join(' '));
    assert.match(r.stderr, /--password needs a value/);
  }
});
