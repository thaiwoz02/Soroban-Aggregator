# @soroban-aggregator/sdk

JavaScript/TypeScript SDK for the Soroban Aggregator.

## Install

```bash
npm install @soroban-aggregator/sdk
```

## Usage

```js
const { AggregatorClient, DataClient, RouterClient } = require('@soroban-aggregator/sdk');

const aggregator = new AggregatorClient({ apiUrl: 'http://localhost:3001/api/v1' });

// Aggregate multiple contract calls
const result = await aggregator.aggregate([
  { contractId: 'C...', function: 'get_price', args: [] },
  { contractId: 'C...', function: 'get_balance', args: ['G...'] },
]);

// Fetch data from multiple contracts
const data = new DataClient();
const unified = await data.fetchMultiple([
  { contractId: 'C...', function: 'total_supply', args: [] },
]);

// Find best route
const router = new RouterClient();
const route = await router.findBestRoute('USDC', 'XLM', 100);
```
