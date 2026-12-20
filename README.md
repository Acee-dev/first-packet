# First Packet

An interactive history of the internet, from the first ARPANET message in 1969 to the modern web.

[Explore First Packet](https://firstpacket.pages.dev)

Scroll through eight chapters with archival photographs, early browser screenshots and an interactive timeline. Built with React, Vite and GSAP ScrollTrigger.

## Run locally

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite.

## Build

Run `npm run build` to generate the static site in `dist/`. The live Cloudflare Pages site uses a direct upload. Pushing to this repository does not redeploy it.

## Sources

The site's **Sources & credits** section links to historical references and image credits. See `src/archive.js` for the text and `src/sources.json` for the image sources. Third-party images belong to their respective rights holders.
