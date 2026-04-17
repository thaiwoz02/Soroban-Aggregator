# Soroban Smart Contracts

Three contracts make up the on-chain layer:

| Contract | Description |
|---|---|
| `aggregator` | Multi-contract call aggregation |
| `router` | Best-route finder for token swaps |
| `batcher` | Batch operation executor |

## Prerequisites

```bash
rustup target add wasm32-unknown-unknown
cargo install --locked soroban-cli
```

## Build

```bash
cargo build --target wasm32-unknown-unknown --release
```

## Deploy (testnet)

```bash
soroban contract deploy \
  --wasm target/wasm32-unknown-unknown/release/soroban_aggregator.wasm \
  --source <YOUR_SECRET_KEY> \
  --rpc-url https://soroban-testnet.stellar.org \
  --network-passphrase "Test SDF Network ; September 2015"
```

Repeat for `soroban_router` and `soroban_batcher`. Paste the returned contract IDs into `backend/.env`.
