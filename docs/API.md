# API design

> **Design draft.** There is no live service or package yet. Use the [sample console](https://useintera.github.io/intera-website/docs.html) to see how responses would look. Field names and codes may change before release.

## Overview

| Step | Request | Purpose |
| --- | --- | --- |
| 1 | `POST /v1/offers` | Ask for the best offer for a swap |
| 2 | `POST /v1/flows` | Submit the offer with the agent's signature |
| 3 | `GET /v1/flows/:id` | Track progress until the asset arrives |

Base URL: not published yet.

## Authentication

Send an API key in the `Authorization` header:

```http
Authorization: Bearer intera_demo_••••••••
```

Keys are scoped when they are created:

| Setting | Options |
| --- | --- |
| Permission | **Offers only** (cannot submit swaps) or **Offers and swaps** |
| Limit per swap | A maximum amount, in USDC, for any single swap |
| Expiry | 7, 30 or 90 days, or never |

A key can be renamed or revoked at any time. A revoked key is refused on its next request. Try this with [demo keys](https://useintera.github.io/intera-website/keys.html).

> An API key can never sign. Every swap still needs a signature from the agent's own wallet.

## 1. Ask for an offer

```http
POST /v1/offers
Content-Type: application/json

{
  "send": "2500 USDC @ base",
  "receive": "ETH @ robinhood-chain",
  "minimum": "0.82"
}
```

| Field | Required | Meaning |
| --- | --- | --- |
| `send` | Yes | Amount, asset and source network |
| `receive` | Yes | Asset and destination network |
| `minimum` | No | The smallest result the agent will accept |

An offer is valid for a short time. After it expires, ask for a new one.

## 2. Submit the signed offer

```http
POST /v1/flows
Content-Type: application/json

{
  "offer": "off_…",
  "signature": "0x…"
}
```

Intera never asks for a private key or recovery phrase. If a message claiming to be from Intera does, do not answer it.

## 3. Track the result

```http
GET /v1/flows/:id
```

| Status | Meaning |
| --- | --- |
| `signed` | The signature was accepted |
| `crossing` | The asset is moving between networks |
| `arrived` | The result is in the agent's wallet |
| `cancelled` | The result would have been below the minimum |

## Errors

| Code | HTTP | What to do |
| --- | --- | --- |
| `missing_key` | 401 | Add your key to the `Authorization` header |
| `invalid_key` | 401 | Check the key, or create a new one |
| `key_revoked` | 401 | Create a new key |
| `key_expired` | 401 | Create a new key |
| `not_permitted` | 403 | Use a key that allows swaps |
| `invalid_amount` | 400 | Send an amount above zero |
| `over_limit` | 403 | Send less, or use a key with a higher limit |
| `offer_expired` | 400 | Ask for a new offer |
| `below_minimum` | 400 | Lower the minimum or wait for a better route |
| `no_route` | 400 | Try another asset or network |

## Integration options

| Option | Example |
| --- | --- |
| Plain language | The agent uses Intera as a tool: "Swap 2500 USDC on Base to ETH, at least 0.82." |
| Library | One TypeScript function call |
| HTTP | The requests above, from any language |
