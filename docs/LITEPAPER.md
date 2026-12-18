# Intera litepaper

**Version 0.1 · December 2026 · Concept stage**

> This litepaper describes a design. Nothing here is live, and details will change as the design is tested. It is not an offer to sell or a solicitation to buy any token.

## 1. Summary

Intera is an asset exchange layer for AI agents. An agent states what it holds and what it needs. Intera compares the routes that could get it there, returns one offer stated as the amount received after all costs, and moves funds only after the agent's own wallet signs.

The goal is to make cross-network exchange something an agent can do safely with one request, without learning the details of every bridge, pool and network.

## 2. The problem

Software agents are beginning to manage money: paying for services, rebalancing treasuries, settling invoices, and moving funds to wherever they are needed. Their assets are spread across many networks.

For an agent, one simple need such as "turn 2,500 USDC on Base into ETH on another network" becomes a chain of decisions:

1. Which bridge or exchange to use, and whether it is safe.
2. Which pools have enough liquidity at this size.
3. How much gas is needed on each network, and in which token.
4. What the agent will actually receive after every fee.
5. What happens if prices move before the transaction lands.

Every decision is a place to fail, to overpay, or to be misled. Each new network multiplies the work. Tools built for people assume a person reading screens and approving pop-ups, which agents do not have.

## 3. The approach

Intera gives the agent one interface and keeps three promises.

| Promise | How |
| --- | --- |
| **The agent keeps control** | Intera prepares operations, but only the agent's wallet can sign them. |
| **The agent sees one honest number** | Offers are ranked and stated by the amount received after route fees and network costs. |
| **A bad result does not happen silently** | The agent sets a minimum. If the result would fall below it, the operation is cancelled. |

### 3.1 The flow

1. **Request.** `POST /v1/offers` with what is sent, what is wanted, and an optional minimum.
2. **Explore.** The route engine evaluates possible paths: direct routes, routes through stable pools, and routes split across several pools.
3. **Choose.** Each path is scored by the final amount received. The best one becomes a single, short-lived offer.
4. **Sign.** The agent checks the offer and signs it with its own wallet.
5. **Cross.** `POST /v1/flows` submits the signed operation. Network costs are taken from the amount sent, so no separate gas token is required.
6. **Arrive.** `GET /v1/flows/:id` reports progress until the asset arrives, with a public transaction record.

### 3.2 Choosing a route

A route's score is the amount the agent would receive at the destination, after:

- the exchange rate along each hop,
- pool and bridge fees,
- network costs on each network touched,
- expected price impact at the requested size.

Small amounts usually favour direct routes with fewer hops. Large amounts often do better when split across pools to reduce price impact. The simulator on the website shows this behaviour with sample figures.

### 3.3 Ways to integrate

| Option | For |
| --- | --- |
| **Plain language** | Agents that use tools. The agent asks for a result in a sentence and Intera is called as a tool. |
| **Library** | Developers who want one function call in TypeScript. |
| **HTTP** | Any language, with direct requests. |

All three use the same routes and the same safety rules.

## 4. Security

See [SECURITY-MODEL.md](SECURITY-MODEL.md) for the full model. The key property is that a compromise of Intera's own systems should not be enough to move an agent's funds, because every operation needs a fresh signature from the agent's wallet, carries a minimum result, and expires quickly.

## 5. The $INTERA token

A token is planned for Robinhood Chain. It is not live.

The token's role, supply, allocation and unlock schedule have **not** been decided. Before any launch, the following will be published on the website and in this repository:

- the contract source code and the result of an independent review,
- total supply, who holds it, and when any team allocation unlocks,
- what the token does in Intera, and what it does not do,
- who can change or pause the contract, if anyone.

Until a contract address appears on the official token page and on [@useintera](https://x.com/useintera), any token using the name is not Intera's.

## 6. Roadmap

| Phase | Goal | Exit criteria |
| --- | --- | --- |
| 1. Prototype | Website, simulator, API design, demo keys | Done |
| 2. Test network | Real transactions with assets of no value | End-to-end flows complete reliably on test networks |
| 3. First agents | Limited developer access with spending limits | Independent security review completed and published |
| 4. For everyone | A simple app for people without an agent | Stable operation with first agents |

## 7. Risks and open questions

Being explicit about what is hard is part of building something people can trust.

- **Bridge and pool risk.** Routes depend on third-party bridges and pools, which can fail or be exploited. Intera will need clear rules for which ones it uses and how quickly it stops using one.
- **Price movement.** Prices can move between offer and execution. Short expiry and the agent's minimum limit the damage but do not remove it.
- **Agent mistakes.** An agent can ask for the wrong thing. Scoped keys and per-swap limits reduce the impact.
- **Regulation.** Rules for exchange services and tokens differ by country and are changing.
- **Token design.** It is still open whether a token is needed for the product to work well. That question will be answered publicly before launch.

## 8. Name

*Inter* is Latin for "between". Intera works between one network and the next, and between an agent's request and its result. The logo shows two halves moving past each other: the asset sent and the asset received.

---

*Intera is an independent project and is not affiliated with or endorsed by Robinhood. Nothing in this document is financial advice.*
