# Contributing

Thanks for looking. Bug reports, fixes and docs are all welcome, and small ones are fine.

## Before you write code

Open an [issue](https://github.com/HassanNadeem1122/meshare/issues/new/choose) first if your change is big or adds a feature, so you don't spend a weekend on something that won't fit. Typos and small fixes can go straight to a pull request.

Things that won't be merged:

- anything that sends the file through a server by default
- anything that makes the receiver install something or sign up

## Setup

You need Node.js 18 or newer.

```sh
git clone https://github.com/HassanNadeem1122/meshare
cd meshare/cli
npm ci
npm link        # makes your copy the `meshare` command
```

The website is plain HTML and JavaScript with no build step. To see your changes, run `npx wrangler dev` in the `app` folder and open the address it prints.

Links you make with the command go to the public site. Use `--expires 1` while you're testing.

## Tests

```sh
cd cli && npm test && cd ..
node --test app/test/*.test.js
node app/public/heartbeat-detector.test.js
node app/public/retry-scheduler.test.js
node research/ormap-cells/ormap.test.js
node research/ormap-cells/adversarial-actor-reuse.test.js
```

The tests never touch the network. CI runs them on Linux and Windows with Node 18 and 24.

No test sends a file between two browsers yet. If you change that part, try it with two browser windows and say in the pull request what you did.

## Pull requests

- One topic for each pull request.
- If you fix a bug, add a test that fails without the fix.
- If people will notice the change, add a line to [CHANGELOG.md](CHANGELOG.md) under "Unreleased".
- Write the commit message so that someone who hasn't seen the code understands why.

One person looks after this, so a review can take a few days.

Everyone here follows the [code of conduct](CODE_OF_CONDUCT.md). Your contribution is published under the [MIT license](LICENSE).
