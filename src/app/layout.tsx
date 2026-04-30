import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'AWS Circuit Breaker', description: 'Emergency kill-switch for AWS infrastructure that automatically detects DDoS attack patterns and implements instant rate' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><head /><body className="bg-slate-950 text-slate-50 antialiased">{children}</body></html>);
}
