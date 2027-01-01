# Security

## Reporting a problem

Please don't open an issue for it. Write to me through [my site](https://scribemigrations.pages.dev/contact) and say what you did, what happened and which version you used. One person looks after this, so a reply may take a few days. I'll tell you when it's fixed and name you in the changelog if you want that.

Only the newest version on npm and the public website get fixes.

## What meshare protects

- Files are encrypted between the two browsers. The relay for strict networks can't read them.
- The Worker never receives the file, unless you use `--backup` on your own copy of it.
- Shared websites run in a sandboxed frame. They can't read the page around them or what other links have stored.
- Only the computer that made a link can turn it off, and nobody can use that name again.
- A copy that differs from the sender's file is refused. The registry keeps the file's SHA-256 fingerprint, and the receiver compares before anything is saved, opened or passed on.

## What it doesn't protect

- **Anyone with the link can get the file.** Names you pick yourself are easy to guess, so use a password or the random name.
- **Some links have no fingerprint.** Links from before this check have none, and neither do links from version 1.0.2 of the command or older, or links made while the registry couldn't be reached. If the receiver can't reach the registry, nothing is compared either. The page only says "same file as the sender's" when it has checked.
- **Anyone who knows a link's name can take one of its 8 places.** What they offer there is refused, but with all 8 taken the real file can't get through.
- **Anyone who knows a link's name can read the fingerprint.** It tells them if you're sharing a file they already have. With a password it is mixed with that, so it doesn't.
- **The password isn't encryption.** It decides who may download. Your browser sends its SHA-256 fingerprint to whoever holds one of the places, so pick one you don't use anywhere else.
- **PeerJS's server introduces the browsers to each other.** You trust it to introduce the right ones.
- **The other person can see your IP address** on a direct connection.

For private files use [croc](https://github.com/schollz/croc) or [magic-wormhole](https://github.com/magic-wormhole/magic-wormhole). They check both ends with a code.
