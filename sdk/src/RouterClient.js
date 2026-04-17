/**
 * RouterClient — SDK wrapper for the Soroban Aggregator routing engine
 */
class RouterClient {
  constructor({ apiUrl = 'http://localhost:3001/api/v1' } = {}) {
    this.apiUrl = apiUrl;
  }

  /**
   * Find the best route for a token swap
   * @param {string} tokenIn
   * @param {string} tokenOut
   * @param {string|number} amount
   */
  async findBestRoute(tokenIn, tokenOut, amount) {
    const res = await fetch(`${this.apiUrl}/route/best`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tokenIn, tokenOut, amount }),
    });
    if (!res.ok) throw new Error(`Route lookup failed: ${res.statusText}`);
    return res.json();
  }
}

module.exports = RouterClient;
