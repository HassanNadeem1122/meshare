// Loaded before the CLI in the tests. Nothing reaches the network, the clipboard
// or a browser. With the registry out of reach the CLI shares in legacy mode.
globalThis.fetch = () => Promise.reject(new Error('offline'));
require('child_process').spawn = () => ({ on() {}, unref() {}, stdin: { end() {} } });
