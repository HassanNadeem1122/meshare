# meshare

[![CI](https://github.com/HassanNadeem1122/meshare/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/HassanNadeem1122/meshare/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/meshare?color=0f4d37)](https://www.npmjs.com/package/meshare)
[![MIT license](https://img.shields.io/badge/license-MIT-0f4d37)](LICENSE)

[Try it](https://meshare.meshareapp.workers.dev) | [How it works](docs/HOW-IT-WORKS.md) | [Run your own](docs/SELF-HOSTING.md) | [Research](research/README.md) | [Changelog](CHANGELOG.md)

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/img/pass-it-on-still.png">
  <img src="docs/img/pass-it-on.gif" alt="You send a file to four friends and close your tab. They pass it on without you until 40 people have it, and no server has a copy." width="100%">
</picture>

## What is meshare?

meshare sends files that keep spreading after you leave. You get a link, a friend opens it, and the file goes from your browser straight to theirs. Then they pass it on to the next person. Up to eight people can pass on a file at the same time.

So once one friend has the file you can close your tab. The link works for as long as somebody has it open. No server keeps a copy, and nobody installs anything or makes an account.

It does the same for small websites and games. You share a folder and people play it straight from the link.

## Getting started

In the browser, open [meshare.meshareapp.workers.dev](https://meshare.meshareapp.workers.dev), pick a file and send the link.

From a terminal, with [Node.js](https://nodejs.org) 18 or newer:

```sh
npx meshare photo.jpg
```

It prints a link and a QR code, then opens a browser tab that does the sending. Keep that tab open until the first person has the file.

To share a website or a game, point it at the folder. There's one in this repo to try.

```sh
git clone https://github.com/HassanNadeem1122/meshare
cd meshare
npx meshare site examples/bounce-demo
```

## Commands

| Command | What it does |
|---|---|
| `meshare <file>` | Share a file |
| `meshare site <folder>` | Share a small website or game, up to 20 MB and 500 files |
| `meshare revoke <id>` | Turn off a link you made on this computer |

| Option | What it does |
|---|---|
| `--name launch-kit` | Pick the end of the link yourself, 3 to 40 letters, digits or dashes |
| `--expires 3` | Days until the link stops working, up to 365. It's 7 if you don't say |
| `--password secret` | Ask for a password before the download |
| `--no-open` | Don't open the browser tab. The address is printed instead |
| `--port 8080` | Use this port for the local page |

`npm i -g meshare` installs it for good.

## Chat rooms

[Live rooms](https://meshare.meshareapp.workers.dev/live.html) work the same way. Pick a name and send the link, and up to about 8 people can talk directly to each other. Messages aren't saved anywhere, so the room is gone when the last person leaves.

## How it works

1. Your browser tab takes one of 8 places under the link's name.
2. Your friend's browser knocks on all 8 and downloads from whoever answers first.
3. When it's done, that browser takes a free place too.

The file itself moves over [WebRTC](https://webrtc.org), which is what video calls in the browser use, and it's encrypted on the way. A small Cloudflare Worker remembers the file's name, size and fingerprint, the expiry date and the password's fingerprint. It never gets the file. [HOW-IT-WORKS.md](docs/HOW-IT-WORKS.md) has the details and the other services involved.

## Before you use it

- If everyone closes their tab, the file can't be downloaded until one of them opens it again. Browsers don't let a closed tab send anything.
- You can turn off a link, but not take back a copy someone already has.
- A password keeps out people who only have the link. It doesn't encrypt the file on anyone's computer.
- A new link refuses a copy that differs from your file. Older links can't check that. [SECURITY.md](SECURITY.md) has the limits, and I still wouldn't use this for anything secret.
- Browsers find each other through [PeerJS's](https://peerjs.com) free server, and nobody promises that it stays up.
- On strict office or school networks the file goes through a relay, which has 500 MB a month for everyone.
- The web page keeps the file in memory. For very large ones, send from the terminal.

## Requirements

| | |
|---|---|
| To receive | A browser with WebRTC, which the current ones all have. I've tested Chrome and Edge |
| To send from a terminal | Node.js 18 or newer, and a browser on the same computer |
| To run your own | A Cloudflare account. See [SELF-HOSTING.md](docs/SELF-HOSTING.md) |

## When to use something else

- [LocalSend](https://github.com/localsend/localsend) is better between devices on the same Wi-Fi.
- [croc](https://github.com/schollz/croc) and [magic-wormhole](https://github.com/magic-wormhole/magic-wormhole) encrypt the file with a code you read out, which is what you want for private files. Both sides install them.
- [WebTorrent](https://github.com/webtorrent/webtorrent) downloads from many people at once. meshare uses one at a time.

## Repository

| Folder | What's in it |
|---|---|
| [`app`](app) | The website and the Worker behind it |
| [`cli`](cli) | The `meshare` command |
| [`examples`](examples) | A small game to share |
| [`research`](research/README.md) | Five studies, including the ones that led nowhere |

`sender.html`, `receiver.html`, `mesh.html` and `live` are the first prototypes.

## Contributing

Bug reports and pull requests are welcome. [CONTRIBUTING.md](CONTRIBUTING.md) has the setup and the tests. Please follow the [code of conduct](CODE_OF_CONDUCT.md).

Found a security problem? Don't open an issue for it. [SECURITY.md](SECURITY.md) says where to write.

## License

[MIT](LICENSE). Libraries by other people keep their own licenses, listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
