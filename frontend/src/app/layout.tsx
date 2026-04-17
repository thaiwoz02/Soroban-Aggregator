import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Soroban Aggregator',
  description: 'Unified interface for Soroban smart contract aggregation',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
