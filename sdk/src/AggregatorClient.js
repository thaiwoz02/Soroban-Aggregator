/**
 * AggregatorClient — SDK wrapper for the Soroban Aggregator API
 */
class AggregatorClient {
  /**
   * @param {object} config
   * @param {string} config.apiUrl - Base URL of the aggregator backend
   */
  constructor({ apiUrl = 'http://localhost:3001/api/v1' } = {}) {
    this.apiUrl = apiUrl;
  }

  /**
   * Aggregate multiple contract calls into one transaction
   * @param {Array<{contractId: string, function: string, args: any[]}>} calls
   */
  async aggregate(calls) {
    const res = await fetch(`${this.apiUrl}/aggregate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ calls }),
    });
    if (!res.ok) throw new Error(`Aggregate failed: ${res.statusText}`);
    return res.json();
  }

  /**
   * Batch multiple operations into one transaction
   * @param {Array<{contractId: string, function: string, args: any[]}>} operations
   */
  async batch(operations) {
    const res = await fetch(`${this.apiUrl}/aggregate/batch`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ operations }),
    });
    if (!res.ok) throw new Error(`Batch failed: ${res.statusText}`);
    return res.json();
  }
}

module.exports = AggregatorClient;
