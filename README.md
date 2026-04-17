# Soroban Aggregator

A middleware and smart contract layer designed to unify and optimize interactions across multiple decentralized services within the Soroban (Stellar) ecosystem.

## Project Structure

```
soroban-aggregator/
├── contracts/          # Rust Soroban smart contracts
├── backend/            # Node.js/Express middleware API
├── frontend/           # Next.js dashboard (optional)
├── sdk/                # Developer SDK
└── docker-compose.yml
```

## Quick Start

### Prerequisites
- Rust + Soroban CLI
- Node.js >= 18
- Docker (optional)

### Smart Contracts
```bash
cd contracts
cargo build --target wasm32-unknown-unknown --release
```

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Phases
- **Phase 1**: Core Aggregation Engine (multi-contract calls, batching)
- **Phase 2**: Data Layer (unified data fetching, API endpoints)
- **Phase 3**: Optimization Engine (routing, gas optimization)
- **Phase 4**: Developer Tools (SDK, dashboard)
