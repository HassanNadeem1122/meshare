# meshare

Send a file straight from your computer to someone's browser. They open a link and don't install anything. After that they can pass it on, so you can close your tab.

```sh
npx meshare photo.jpg
```

You get a link and a QR code, and a browser tab opens that does the sending. You need Node.js 18 or newer.

| Command | What it does |
|---|---|
| `meshare <file>` | Share a file |
| `meshare site <folder>` | Share a small website or game, up to 20 MB and 500 files |
| `meshare revoke <id>` | Turn off a link you made on this computer |

| Option | What it does |
|---|---|
| `--name launch-kit` | Pick the end of the link yourself |
| `--expires 3` | Days until the link stops working. It's 7 if you don't say |
| `--password secret` | Ask for a password before the download |
| `--no-open` | Don't open the browser tab. The address is printed instead |
| `--port 8080` | Use this port for the local page |

Two things to know. If everyone closes their tab, the file can't be downloaded until one of them opens it again. And you can turn off a link, but not take back a copy someone already has.

[How it works, its limits and the code](https://github.com/HassanNadeem1122/meshare)

MIT license
