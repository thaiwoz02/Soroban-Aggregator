const { simulateContractCall } = require('../soroban/client');

const ROUTER_CONTRACT_ID = process.env.ROUTER_CONTRACT_ID;

/**
 * Find the best route for a token pair using the on-chain router contract
 */
async function findBestRoute(tokenIn, tokenOut, amount) {
  if (!ROUTER_CONTRACT_ID) {
    throw new Error('ROUTER_CONTRACT_ID not configured');
  }

  const result = await simulateContractCall(ROUTER_CONTRACT_ID, 'find_best_route', [
    tokenIn,
    tokenOut,
  ]);

  return {
    tokenIn,
    tokenOut,
    amount,
    route: result,
  };
}

module.exports = { findBestRoute };
