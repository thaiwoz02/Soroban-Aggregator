const { simulateContractCall } = require('../soroban/client');

const AGGREGATOR_CONTRACT_ID = process.env.AGGREGATOR_CONTRACT_ID;

/**
 * Aggregate multiple contract calls via the on-chain aggregator contract
 */
async function aggregate(calls) {
  if (!AGGREGATOR_CONTRACT_ID) {
    throw new Error('AGGREGATOR_CONTRACT_ID not configured');
  }

  // Build the calls argument for the on-chain contract
  // In production, serialize calls to Soroban XDR types
  const result = await simulateContractCall(AGGREGATOR_CONTRACT_ID, 'aggregate', [calls]);

  return {
    success: true,
    callCount: calls.length,
    result,
  };
}

/**
 * Batch multiple operations via the on-chain batcher contract
 */
async function batch(operations) {
  const BATCHER_CONTRACT_ID = process.env.BATCHER_CONTRACT_ID;
  if (!BATCHER_CONTRACT_ID) {
    throw new Error('BATCHER_CONTRACT_ID not configured');
  }

  const result = await simulateContractCall(BATCHER_CONTRACT_ID, 'execute_batch', [operations]);

  return {
    success: true,
    operationCount: operations.length,
    result,
  };
}

module.exports = { aggregate, batch };
