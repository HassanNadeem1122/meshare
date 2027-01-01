# Changelog

Versions are the ones on [npm](https://www.npmjs.com/package/meshare). The website is updated on its own, so its changes have dates.

## Unreleased

- **Added:** A new link carries the file's fingerprint, and the receiver refuses a copy that differs from your file.
- **Changed:** A misspelled option stops the command. Before, `--pasword secret` shared the file without a password and said nothing. An option without its value is an error too.
- **Security:** Other websites can no longer read the file from the local page while you share it.
- **Added:** `meshare --help` and `meshare --version`.
- **Added:** Tests for the command, and CI that runs every test on each push.

## Website

- **30 July 2026:** People in a live room reconnect at different moments after someone drops out.
- **28 July 2026:** Downloads come from the first person who answers. It used to be whoever held the lowest place.
- **27 July 2026:** Live rooms don't announce someone again and again while their connection flickers. Also a [guide](https://meshare.meshareapp.workers.dev/guide) in plain words.
- **19 July 2026:** Live rooms, for chats that leave nothing behind.
- **14 July 2026:** You can name a link in the browser too.
- **11 July 2026:** You can share a folder from the browser, not only from the terminal.

## 1.0.2 (21 July 2026)

- **Changed:** Plainer messages in the terminal and on the sending page.

## 1.0.1 (21 July 2026)

- **Changed:** The website moved to `meshare.meshareapp.workers.dev`.
- **Changed:** Backups are off unless you ask for one with `--backup`. The `--no-backup` option is gone.
- **Changed:** The sending page has the same look as the website.

## 1.0.0 (11 July 2026)

First release, with links, QR codes, `--name`, `--expires`, `--password`, `meshare site` and `meshare revoke`.
