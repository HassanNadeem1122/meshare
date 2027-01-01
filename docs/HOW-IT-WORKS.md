# How meshare works

Say you share `photo.jpg` under the name `beach`, and Anna opens the link.

```mermaid
%%{init: {"theme": "neutral"}}%%
sequenceDiagram
    participant You
    participant R as Registry (Worker)
    participant P as PeerJS
    participant Anna
    participant Ben
    You->>R: beach, 2 MB, expires in 7 days
    You->>P: I am meshare-beach-0
    Anna->>R: is beach still active?
    Anna->>P: connect me to meshare-beach-0 to 7
    You-->>Anna: the file, browser to browser
    Anna->>P: I am meshare-beach-1
    Note over You: closes the tab
    Ben->>P: connect me to meshare-beach-0 to 7
    Anna-->>Ben: the file, browser to browser
```

## Finding someone who has the file

Each link has 8 places, named `meshare-<name>-0` to `meshare-<name>-7`. A browser that has the file takes the first free one on the PeerJS server. A browser that wants it calls all 8 at once and downloads from the first that answers.

It used to try them in order. Then a slow computer in place 0 slowed everyone down. [The study](../research/seeder-selection/FINDINGS.md) measured four ways to choose, and the race is the one that went in. Asking everyone for their ping first never won.

If the download breaks off, the browser goes on to the next place.

## Sending it

The file goes through a WebRTC data channel in pieces of 16 KB. The sender waits when more than 4 MB is queued, so a slow receiver doesn't fill up memory. At the end the receiver compares the number of bytes, then the file's SHA-256 fingerprint with the one the sender left at the registry. If they differ, the copy is thrown away and the browser tries the next place.

Up to 64 MB the browser works out the fingerprint by itself. It needs the whole file in memory for that, so bigger files go through [`sha256.js`](../app/public/sha256.js) in parts of 4 MB. The same code takes about 25 seconds for 1 GB in Node on my laptop, and the page shows how far it is.

Most home networks allow a direct connection. If one doesn't, the browsers use a TURN relay. The relay passes on encrypted data and can't read it.

## Passing it on

When a download finishes, the browser stores the file in IndexedDB and takes a place. Opening the page again the next day brings the file back from there without downloading it.

Once all 8 places are taken, people can still download the file but don't pass it on.

## Sharing from a terminal

Node.js has no WebRTC. So the command starts a small server that only your computer can reach, and opens a browser tab on it. The tab reads the file and sends it, and tells the terminal how many people are connected.

The tab holds the file in memory, so it keeps sending if you close the terminal.

## Websites and games

`meshare site` packs the folder into one bundle with a list of the files and a SHA-256 fingerprint of each. The receiver checks every fingerprint before anything runs. Files it already has from an earlier version aren't downloaded again.

The site then runs in a sandboxed frame. It can run scripts, but it can't read anything that belongs to the page around it.

Pages with plain scripts, styles, pictures and sound work. Sites that load their own files with `fetch()`, or have several pages with their own addresses, don't work yet.

Folders called `node_modules` and anything that starts with a dot are left out.

## What the registry knows

The Worker in [`app/src/worker.js`](../app/src/worker.js) keeps one record for each link:

- the file's name, size and type
- its SHA-256 fingerprint, mixed with the password if there is one
- when it was made, when it expires and whether it was turned off
- a SHA-256 fingerprint of the password, if there is one
- a secret token that lets you turn the link off, also kept in `.meshare/shares.json` in your home folder

Names that were turned off can't be used again, by you or anybody else. Otherwise someone could take the name over and send something different to people who still have the link. Names that expired are free again.

One address can make 10 links an hour.

## Services it depends on

| Service | For | If it's down |
|---|---|---|
| Cloudflare Workers | The page and the registry | Links don't open, unless the page is already in the browser's cache |
| PeerJS cloud server | Introducing browsers to each other | No new downloads start |
| Metered | The relay for strict networks | Only people on those networks are affected |
| cdnjs | The PeerJS library | The page can't connect to anyone |
