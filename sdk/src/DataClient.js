/**
 * DataClient — SDK wrapper for the Soroban Aggregator data layer
 */
class DataClient {
  constructor({ apiUrl = 'http://localhost:3001/api/v1' } = {}) {
    this.apiUrl = apiUrl;
  }

  /**
   * Fetch and unify data from multiple contracts
   * @param {Array<{contractId: string, function: string, args: any[]}>} sources
   */
  async fetchMultiple(sources) {
    const res = await fetch(`${this.apiUrl}/data/fetch`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sources }),
    });
    if (!res.ok) throw new Error(`Data fetch failed: ${res.statusText}`);
    return res.json();
  }

  /**
   * Fetch data from a single contract
   * @param {string} contractId
   * @param {string} fn - function name
   * @param {any[]} args
   */
  async fetchOne(contractId, fn, args = []) {
    const params = new URLSearchParams({ fn, args: JSON.stringify(args) });
    const res = await fetch(`${this.apiUrl}/data/contract/${contractId}?${params}`);
    if (!res.ok) throw new Error(`Data fetch failed: ${res.statusText}`);
    return res.json();
  }
}

module.exports = DataClient;
