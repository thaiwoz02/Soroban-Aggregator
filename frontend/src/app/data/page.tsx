'use client';
import { useState } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';

export default function DataPage() {
  const [sources, setSources] = useState('[\n  {\n    "contractId": "",\n    "function": "",\n    "args": []\n  }\n]');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/data/fetch`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sources: JSON.parse(sources) }),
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
      <h1>Data Explorer</h1>
      <form onSubmit={handleSubmit}>
        <label>
          <div>Sources (JSON array):</div>
          <textarea
            rows={10}
            cols={60}
            value={sources}
            onChange={e => setSources(e.target.value)}
          />
        </label>
        <br />
        <button type="submit" disabled={loading}>
          {loading ? 'Fetching...' : 'Fetch Data'}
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
