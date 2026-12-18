<p align="center">
  <img src="assets/brand/banner.png" alt="Intera: many currents, one destination" width="100%">
</p>

<p align="center">
  <img src="assets/brand/logo.svg" alt="" width="56"><br>
  <strong>Intera</strong><br>
  An asset exchange layer for AI agents. The agent names the result it needs, and Intera finds the way there.
</p>

<p align="center">
  <a href="https://x.com/useintera">X: @useintera</a> ·
  <a href="docs.html">Docs</a> ·
  <a href="token.html">Token status</a> ·
  <a href="LICENSE">MIT License</a>
</p>

---

> [!IMPORTANT]
> Intera is at the concept stage. The site includes a simulator and a demo API key page; no wallet is connected, no service is live and no funds move. The $INTERA token has **not** launched. Until a contract address is published on the Token page and on [@useintera](https://x.com/useintera), any token using the name is not ours. Intera is an independent project and is not affiliated with or endorsed by Robinhood.

## What Intera does

AI agents increasingly hold assets on more than one network. Moving value between them still means choosing bridges, pools and gas tokens by hand. Intera turns that into one request:

1. **Request.** The agent states what it holds and what it needs.
2. **Explore.** Possible routes are compared side by side.
3. **Choose.** The route that delivers the most, after all costs, wins.
4. **Sign.** Nothing moves until the agent's own wallet signs. Intera never holds keys.
5. **Cross.** Network costs come out of the amount sent, so no separate gas token is needed.
6. **Arrive.** The asset lands in the agent's wallet with a record anyone can check.

## This repository

The public website for Intera: a static site with no build step for the pages themselves.

| Page | What it shows |
| --- | --- |
| [`index.html`](index.html) | Landing page with a scroll-driven animation, route simulator, integration guide, roadmap and FAQ |
| [`docs.html`](docs.html) | Draft API design: offers, submit, track, errors, and a sample console |
| [`keys.html`](keys.html) | Demo API keys with permissions, per-swap limits, expiry and a request tester |
| [`token.html`](token.html) | Current status of the planned $INTERA token |

```
.
├── index.html          landing page
├── docs.html           API design draft
├── keys.html           demo API keys
├── token.html          token status
├── pages.css           shared style for docs, keys and token
├── pages.js            shared script for docs, keys and token
├── objects3d.js        built 3D objects (generated, do not edit)
├── src/objects3d.js    source of the 3D objects (three.js)
└── assets/brand/       logo and banner
```

### Highlights

- Scroll-driven canvas animation with spring-damped motion, tuned for 60 fps
- Rounded 3D objects rendered with WebGL, with a 2D fallback when WebGL is unavailable
- Honors `prefers-reduced-motion`
- Responsive from 360 px phones to wide desktops
- Demo API keys are hashed with SHA-256 in the browser and only the hash and last four characters are stored locally

## Run locally

Any static file server works. With Node.js installed:

```bash
npm run dev
```

Then open <http://localhost:4179>. Opening `index.html` directly from disk may stop the 3D objects from loading, so use a server.

### Rebuild the 3D objects

Only needed after editing `src/objects3d.js`:

```bash
npm install
npm run build:3d
```

## Deploy

The site is plain HTML, CSS and JavaScript. Publish the repository root on any static host, such as GitHub Pages, Cloudflare Pages, Netlify or Vercel. No environment variables or server code are required.

## Roadmap

- [x] Concept site, simulator and API design draft
- [x] Demo API keys
- [ ] Public testnet for agent requests
- [ ] Security review before any mainnet release
- [ ] $INTERA token launch on Robinhood Chain (date not set)

## Contributing

Issues and pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first. For security issues, follow [SECURITY.md](SECURITY.md) instead of opening a public issue.

## License

Code is released under the [MIT License](LICENSE). The Intera name, logo and brand images are not covered by the license.
