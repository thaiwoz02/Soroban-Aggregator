'use client';
import { useState } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';

export default function RoutePage() {
  const [tokenIn, setTokenIn] = useState('');
  const [tokenOut, setTokenOut] = useState('');
  const [amount, setAmount] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/route/best`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tokenIn, tokenOut, amount }),
      });
      const data = await res.json();
      setResult(JSON.stringify(data, null, 2));
    } catch (err: any) {
      setResult(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ fontFamily: 'sans-serif', padding: '2rem' }}>
      <h1>Route Finder</h1>
      <form onSubmit={handleSubmit}>
        <div><label>Token In: <input value={tokenIn} onChange={e => setTokenIn(e.target.value)} /></label></div>
        <div><label>Token Out: <input value={tokenOut} onChange={e => setTokenOut(e.target.value)} /></label></div>
        <div><label>Amount: <input value={amount} onChange={e => setAmount(e.target.value)} /></label></div>
        <br />
        <button type="submit" disabled={loading}>
          {loading ? 'Finding...' : 'Find Best Route'}
        </button>
      </form>
      {result && (
        <pre style={{ background: '#f4f4f4', padding: '1rem', marginTop: '1rem' }}>
          {result}
        </pre>
      )}
    </main>
  );
}
