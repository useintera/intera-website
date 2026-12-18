<p align="center">
  <img src="assets/brand/banner.png" alt="Intera: many currents, one destination" width="100%">
</p>

<h1 align="center">
  <img src="assets/brand/logo.svg" alt="" width="40" align="center">&nbsp;Intera
</h1>

<p align="center">
  <strong>The asset exchange layer for AI agents.</strong><br>
  The agent names the result it needs. Intera finds the way there.
</p>

<p align="center">
  <a href="https://useintera.github.io/intera-website/"><img alt="Website" src="https://img.shields.io/badge/website-live-1b2f57?style=flat-square"></a>
  <img alt="Stage" src="https://img.shields.io/badge/stage-concept-ffb23e?style=flat-square">
  <img alt="Token" src="https://img.shields.io/badge/%24INTERA-not%20launched-e2382d?style=flat-square">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-1b2f57?style=flat-square"></a>
  <a href="https://x.com/useintera"><img alt="X: @useintera" src="https://img.shields.io/badge/X-%40useintera-000000?style=flat-square&logo=x"></a>
</p>

<p align="center">
  <a href="https://useintera.github.io/intera-website/">Website</a> ·
  <a href="docs/LITEPAPER.md">Litepaper</a> ·
  <a href="docs/API.md">API design</a> ·
  <a href="docs/SECURITY-MODEL.md">Security model</a> ·
  <a href="ROADMAP.md">Roadmap</a> ·
  <a href="docs/FAQ.md">FAQ</a>
</p>

---

> [!IMPORTANT]
> **Intera is at the concept stage.** The website includes a route simulator and a demo API key page. No wallet is connected, no service is live and no funds move.
>
> **The $INTERA token has not launched.** No contract address has been published, nothing is for sale and there is no presale. Until an address appears on the [official token page](https://useintera.github.io/intera-website/token.html) **and** on [@useintera](https://x.com/useintera), any token using the name is not ours.
>
> Intera is an independent project. It is not affiliated with, sponsored by or endorsed by Robinhood.

## Contents

- [Why Intera](#why-intera)
- [How it works](#how-it-works)
- [Design principles](#design-principles)
- [What exists today](#what-exists-today)
- [API preview](#api-preview)
- [Security model](#security-model)
- [The $INTERA token](#the-intera-token)
- [Roadmap](#roadmap)
- [Repository layout](#repository-layout)
- [Run the website locally](#run-the-website-locally)
- [Contributing](#contributing)
- [Official channels](#official-channels)
- [Disclaimer](#disclaimer)
- [License](#license)

## Why Intera

AI agents are starting to hold and spend digital assets for the people and companies that run them. Those assets rarely sit on one network. A treasury agent might hold USDC on Base and need ETH on another chain an hour later.

Today that single need turns into many decisions: which bridge, which pool, which network, how much gas, and whether the route is still good by the time the transaction lands. Each decision is a place for an agent to fail, to overpay, or to be tricked.

Intera removes those decisions from the agent. The agent states **what it holds and what it needs**. Intera compares the possible routes, returns one clear offer, and only moves funds after the agent's own wallet signs.

| Without Intera | With Intera |
| --- | --- |
| The agent picks bridges and pools itself | The agent sends one request |
| Separate gas tokens on every network | Costs are taken from the asset being sent |
| Hard to know the real amount received | Every offer states the amount after all costs |
| Custody and approvals spread across tools | Keys never leave the agent's wallet |
| A bad route fills silently | A minimum the agent sets cancels a bad fill |

## How it works

```mermaid
flowchart LR
    A["Agent<br/>holds 2,500 USDC on Base"] -->|1. Request| B["Intera<br/>route engine"]
    B -->|2. Explore| R1["Route A<br/>direct"]
    B -->|2. Explore| R2["Route B<br/>via stable pool"]
    B -->|2. Explore| R3["Route C<br/>split across pools"]
    R1 & R2 & R3 -->|3. Choose best after costs| O["One offer"]
    O -->|4. Sign with agent wallet| S{{"Signature"}}
    S -->|5. Cross networks| C["Destination network"]
    C -->|6. Arrive with public record| W["Agent wallet<br/>receives ETH"]
```

1. **Request.** The agent states what it sends and what it wants to receive, and can set a minimum it will accept.
2. **Explore.** Possible routes are compared side by side, including bridges, pools and split routes.
3. **Choose.** The route that delivers the most after route fees and network costs is selected. The agent receives a single offer.
4. **Sign.** Nothing moves until the agent signs the offer with its own wallet. Intera never sees a private key.
5. **Cross.** The asset moves between networks. Network costs come out of the amount sent, so the agent does not need a separate gas token.
6. **Arrive.** The result lands in the agent's wallet with a transaction record anyone can verify.

The landing page tells this story as a scroll-driven animation, and the [simulator](https://useintera.github.io/intera-website/?go=simulator) lets you change amounts and assets to see which route wins.

## Design principles

| Principle | What it means in practice |
| --- | --- |
| **No custody** | Intera prepares operations. Only the agent's wallet can approve them. |
| **One number that matters** | Routes are ranked by the final amount received, not by headline rate. |
| **A clear floor** | If the result would fall below the agent's minimum, the operation is cancelled instead of filled. |
| **Least privilege** | API keys are scoped: offers only, or offers and swaps, with a per-swap limit and an expiry date. |
| **Plain to integrate** | One HTTP request, one library call, or a tool the agent can use from plain language. |
| **Honest by default** | Sample figures are labelled as samples. Nothing is presented as live before it is. |

## What exists today

Being clear about status is part of earning trust, so here is exactly what is built and what is not.

| Component | Status | Notes |
| --- | --- | --- |
| Website and scroll animation | ✅ Live | [useintera.github.io/intera-website](https://useintera.github.io/intera-website/) |
| Route simulator | ✅ Live (sample data) | Rates and costs are illustrative, not market prices |
| API design draft | ✅ Published | [docs/API.md](docs/API.md) and the [docs page](https://useintera.github.io/intera-website/docs.html) |
| Demo API keys | ✅ Live (browser only) | Keys are created and stored in your own browser |
| Route engine | 🔜 Planned | Not live |
| Test network | 🔜 Planned | Assets with no value |
| Mainnet | ⏳ Not scheduled | Only after an independent security review |
| $INTERA token | ⏳ Not launched | No address, no supply decision, no date |

## API preview

The interface is a design draft. There is no live endpoint yet. Full details are in [docs/API.md](docs/API.md).

**Ask for an offer**

```http
POST /v1/offers
Authorization: Bearer intera_demo_••••
Content-Type: application/json

{
  "send": "2500 USDC @ base",
  "receive": "ETH @ robinhood-chain",
  "minimum": "0.82"
}
```

**Submit the signed offer, then track it**

```http
POST /v1/flows            { "offer": "off_…", "signature": "0x…" }
GET  /v1/flows/:id        → signed · crossing · arrived · cancelled
```

Errors use stable, documented codes such as `offer_expired`, `below_minimum`, `over_limit` and `no_route`, each with a clear next step.

## Security model

Intera is designed so that a compromised Intera service **cannot** move an agent's funds on its own. The full model is in [docs/SECURITY-MODEL.md](docs/SECURITY-MODEL.md). In short:

- Private keys and recovery phrases stay in the agent's wallet. Intera never asks for them.
- Every operation needs a fresh signature from the agent's wallet.
- Each offer carries a minimum result and a short expiry.
- API keys can be limited per swap, set to expire, and revoked in one step.
- On the demo key page, keys are hashed with SHA-256 in the browser, and only the hash and the last four characters are stored.

Found a problem? Please follow [SECURITY.md](SECURITY.md) instead of opening a public issue.

## The $INTERA token

A token is **planned** for Robinhood Chain. It is **not** live today.

| | |
| --- | --- |
| Ticker | $INTERA |
| Planned network | Robinhood Chain |
| Contract address | Not published |
| Supply and allocation | Not decided |
| Launch date | Not set |
| Presale | None |

Before anyone is asked to make a decision, these will be published: the contract source code and the result of an independent review, total supply and allocation with unlock dates, what the token does and does not do in Intera, and who can change or pause the contract.

> [!CAUTION]
> Intera will never DM you first, never offer early access or a presale in private messages, and never ask for your recovery phrase or private key.

## Roadmap

| Phase | Goal | Status |
| --- | --- | --- |
| **1. Prototype** | Website, flow, route simulator, API design, demo keys | ✅ Done |
| **2. Test network** | Real transactions with assets that hold no value | 🔜 Next |
| **3. First agents** | Limited access for developers, with spending limits | ⏳ Planned |
| **4. For everyone** | A simple app for people without an agent | ⏳ Planned |

Details, including what must be true before each phase starts, are in [ROADMAP.md](ROADMAP.md).

## Repository layout

```
.
├── index.html              Landing page: animation, simulator, integration, roadmap, FAQ
├── docs.html               API design draft with a sample console
├── keys.html               Demo API keys: permissions, limits, expiry, tester
├── token.html              $INTERA token status
├── pages.css               Shared style for docs, keys and token
├── pages.js                Shared script for docs, keys and token
├── objects3d.js            Built 3D objects (generated, do not edit)
├── src/objects3d.js        Source of the 3D objects (three.js)
├── assets/brand/           Logo and banner
├── docs/                   Litepaper, API, security model, FAQ, brand
└── .github/                Issue and pull request templates
```

**Technical notes**

- Plain HTML, CSS and JavaScript. No framework and no build step for the pages.
- The river animation runs on a 2D canvas with critically damped springs, so motion looks the same at 60 Hz and 144 Hz.
- The 3D objects are rendered with three.js and WebGL. If WebGL is unavailable, a 2D canvas fallback is drawn instead.
- Respects `prefers-reduced-motion`, and works from 360 px phones to wide desktops.
- Internal links jump between sections without adding `#` to the address.

## Run the website locally

Any static file server works. With Node.js 18 or newer:

```bash
git clone https://github.com/useintera/intera-website.git
cd intera-website
npm run dev
```

Then open <http://localhost:4179>. Opening `index.html` straight from disk may stop the 3D objects from loading, so use a server.

To rebuild the 3D objects after editing `src/objects3d.js`:

```bash
npm install
npm run build:3d
```

**Deploy:** publish the repository root on any static host, such as GitHub Pages, Cloudflare Pages, Netlify or Vercel. No environment variables or server code are needed.

## Contributing

Issues and pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) and follow the [Code of Conduct](CODE_OF_CONDUCT.md). For help, see [SUPPORT.md](SUPPORT.md). Notable changes are listed in [CHANGELOG.md](CHANGELOG.md).

## Official channels

| Channel | Link |
| --- | --- |
| Website | <https://useintera.github.io/intera-website/> |
| X | [@useintera](https://x.com/useintera) |
| GitHub | [github.com/useintera](https://github.com/useintera) |

Any other account claiming to be Intera is not official until it is listed here.

## Disclaimer

This repository and the website are provided for information only. Nothing here is financial, investment, legal or tax advice, or an offer to sell or a solicitation to buy any token. Crypto assets are volatile and can lose all of their value. Figures shown in the simulator are examples. Intera is not affiliated with Robinhood, Base, Ethereum, Arbitrum, Circle or any other company or network named on the site; names are used only to describe networks and assets.

## License

The code is released under the [MIT License](LICENSE). The Intera name, logo and brand images in `assets/brand` are not covered by the license. See [docs/BRAND.md](docs/BRAND.md).

<p align="center"><sub>Built in the open by <a href="https://github.com/useintera">Intera</a>.</sub></p>
