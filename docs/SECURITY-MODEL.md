# Security model

> This describes the intended design. Intera is at the concept stage and no service is live.

## Goal

A compromise of Intera's own systems should not, on its own, be enough to move an agent's funds.

## Assumptions

- The agent controls a wallet and keeps its private key safe.
- Networks, bridges and pools used by routes can fail or be attacked.
- API keys can leak.
- Messages and websites can impersonate Intera.

## Controls

| Risk | Control |
| --- | --- |
| Intera's servers are compromised | Intera holds no keys. Every operation needs a fresh signature from the agent's wallet. |
| A leaked API key | Keys are scoped (offers only, or offers and swaps), limited per swap, can expire, and can be revoked in one step. An API key can never sign. |
| Prices move after an offer | Offers expire quickly. The agent's minimum cancels any result below it. |
| A route is worse than shown | Offers are stated as the amount received after all costs, and the minimum is enforced at execution. |
| Phishing and fake tokens | Intera never asks for a recovery phrase or private key, never DMs first, and lists its only official channels in the README. |
| A bridge or pool fails | Routes will be limited to vetted venues, with the ability to stop using one quickly. Rules will be published before mainnet. |

## Demo key page

On the [demo API key page](https://useintera.github.io/intera-website/keys.html), keys are created in the browser. Only a SHA-256 hash and the last four characters are stored in the browser's local storage. The full key is shown once. Nothing is sent to a server.

## Before mainnet

- An independent security review of contracts and services, with the report published.
- A public list of the bridges and pools routes may use.
- A responsible disclosure process (see [SECURITY.md](../SECURITY.md)).

## Reporting

Please report vulnerabilities privately as described in [SECURITY.md](../SECURITY.md).
