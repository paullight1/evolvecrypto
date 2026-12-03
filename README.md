# EvolveCrypto — Five Exchange Candidates

The partner preview is a standalone crypto quote desk. It calculates asset-to-asset estimates, including a 0.30% fee, using fixed demonstration prices and integer arithmetic. It never connects to a wallet or executes a trade.

## Start the partner preview

Use Node 22 or newer, then open http://127.0.0.1:4100.

```sh
BRAND_NAME="Harbor Exchange" BRAND_THEME=indigo node preview/server.mjs
node --test preview/market.test.mjs
```

The default name is EvolveCrypto. Select the jade, indigo or plum theme. Set `HOST` and `PORT` to change the listener. The browser reads the public identity and reference prices from `GET /api/market`. `GET /api/quote?from=BTC&to=ETH&amount=0.25` calculates an estimate. The preview requires no provider account or dependency installation.

Set `BRAND_LOGO_FILE` to a local PNG up to 64 KiB and `BRAND_ACCENT` to a six-digit hex colour to use a partner's own logo and palette. The server checks the colour for 4.5:1 contrast against white. Restart the server to apply changes.

## Exchange candidates

The five independent upstream source trees are checked into `projects/`. Each has its own integrations and licence terms.

| Folder | Original project | Model |
| --- | --- | --- |
| `projects/exclip` | [ExClip](https://github.com/ColdAI-org/exclip) | D: cross-chain swaps |
| `projects/uswap-zero` | [uSwap Zero](https://github.com/uSwapExchange/zero) | D: crypto swaps |
| `projects/mg-exchange` | [MG Exchange](https://github.com/MG-Trading-Terminal/mg-exchange) | B: spot/futures exchange |
| `projects/currency-exchange-platform` | [Currency Exchange Platform](https://github.com/imranbru99/currency-exchange-platform-p2p) | A: fiat/crypto exchange desk |
| `projects/cryplio` | [Cryplio](https://github.com/parvejhossain55/cryplio) | C: P2P marketplace |

A normal clone includes all five source snapshots. The vendor workflow records the selected revisions.

## Evaluation

Open engineering reviews cover [ExClip signing and recovery](https://github.com/paullight1/evolvecrypto/issues/1), [uSwap refunds](https://github.com/paullight1/evolvecrypto/issues/2), [MG Exchange ledger and custody](https://github.com/paullight1/evolvecrypto/issues/3), [Currency Exchange settlement](https://github.com/paullight1/evolvecrypto/issues/4) and [Cryplio withdrawals](https://github.com/paullight1/evolvecrypto/issues/5).

Keep projects isolated. Compare real working features, source-code licences, deployment requirements, accounting and custody security, fiat integrations, compliance, test coverage, and mobile usability. Do not combine code or connect live customer funds until a project has passed an independent security review and regulatory assessment.

MG Exchange uses AGPL-3.0, which can require making modified network-served source available; Cryplio has no verified reuse licence. Check upstream licences before commercial reuse.
