const { simulateContractCall } = require('../soroban/client');

/**
 * Fetch data from multiple contracts in parallel and unify results
 */
async function fetchMultiple(sources) {
  const results = await Promise.allSettled(
    sources.map(({ contractId, function: fn, args = [] }) =>
      simulateContractCall(contractId, fn, args)
    )
  );

  return results.map((r, i) => ({
    source: sources[i].contractId,
    function: sources[i].function,
    status: r.status,
    data: r.status === 'fulfilled' ? r.value : null,
    error: r.status === 'rejected' ? r.reason?.message : null,
  }));
}

/**
 * Fetch data from a single contract
 */
async function fetchOne(contractId, fn, args = []) {
  const result = await simulateContractCall(contractId, fn, args);
  return { contractId, function: fn, data: result };
}

module.exports = { fetchMultiple, fetchOne };
