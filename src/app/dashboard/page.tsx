'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
export default function Dashboard() {
  const router = useRouter();
  useEffect(() => { if (!localStorage.getItem('auth_token')) router.push('/auth'); }, [router]);
  return (<main className="min-h-screen bg-slate-950 text-slate-50 p-8"><div className="max-w-5xl mx-auto"><h1 className="text-3xl font-bold mb-2">AWS Circuit Breaker</h1><p className="text-slate-400 mb-8">Emergency kill-switch for AWS infrastructure that automatically detects DDoS attack patterns and implements instant rate</p><div className="grid grid-cols-1 md:grid-cols-3 gap-6"><div key={0} className="bg-slate-800 rounded-xl p-6"><h3 className="font-semibold text-slate-200 mb-2">Real-time CloudWatch anomaly detection analyzing request rates, data transfer, and error patterns against baseline traffic</h3><p className="text-slate-400 text-sm">Feature active</p></div><div key={1} className="bg-slate-800 rounded-xl p-6"><h3 className="font-semibold text-slate-200 mb-2">Automatic WAF rule deployment to throttle suspicious IPs when attack signatures detected (Layer 7 protection)</h3><p className="text-slate-400 text-sm">Feature active</p></div><div key={2} className="bg-slate-800 rounded-xl p-6"><h3 className="font-semibold text-slate-200 mb-2">Emergency kill-switch that instantly disables CloudFront distributions or restricts S3 bucket policies to stop billing hemorrhaging</h3><p className="text-slate-400 text-sm">Feature active</p></div></div></div></main>);
}
