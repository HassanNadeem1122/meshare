// Like offline.js, but the registry answers. What it was sent goes to stderr.
require('./offline.js');
globalThis.fetch = async (url, { body }) => {
  process.stderr.write(`sent ${body}\n`);
  return new Response(JSON.stringify({ fileId: 'beach', expiresAt: Date.now() + 1000 }), { status: 201 });
};
