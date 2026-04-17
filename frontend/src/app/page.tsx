export default function Home() {
  return (
    <main style={{ fontFamily: 'sans-serif', padding: '2rem' }}>
      <h1>Soroban Aggregator Dashboard</h1>
      <p>Unified interface for multi-contract aggregation on Stellar/Soroban.</p>
      <nav>
        <ul>
          <li><a href="/aggregate">Aggregate Calls</a></li>
          <li><a href="/data">Data Explorer</a></li>
          <li><a href="/route">Route Finder</a></li>
        </ul>
      </nav>
    </main>
  );
}
