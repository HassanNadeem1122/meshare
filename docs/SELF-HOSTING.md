# Run your own

The website and the registry are one Cloudflare Worker, in [`app`](../app). You need a Cloudflare account and Node.js.

1. Make a place to store the links. Wrangler prints an ID.

   ```sh
   cd app
   npx wrangler login
   npx wrangler kv namespace create SHARES
   ```

2. Put that ID in [`app/wrangler.toml`](../app/wrangler.toml), in place of the one that's there.

3. Publish it.

   ```sh
   npx wrangler deploy
   ```

The page uses the registry on its own address as long as that ends in `workers.dev`. On your own domain, change `apiBase` near the top of the script in `app/public/index.html`. For the command, change `APP_URL` in `cli/cli.js`, then run `npm link` in the `cli` folder.

## The relay

Strict networks need a TURN relay. The page asks the addresses in `turnEndpoints` for short-lived credentials and expects an answer like this:

```json
{ "iceServers": [{ "urls": "turn:relay.example.com:443", "username": "...", "credential": "..." }] }
```

The Worker I use for that isn't in this repo. Most TURN providers can hand out such credentials. Put your address in `app/public/index.html`, `app/public/live.html` and `cli/seeder.html`. Without a relay, everything still works on ordinary home networks.

## Backups

The Worker can keep a copy of a file in Cloudflare R2, for the times nobody is online. It's turned off on the public site. To use it, uncomment the last block in `wrangler.toml` and share with `--backup`.
