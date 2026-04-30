import Link from 'next/link';
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-800">
        <span className="text-xl font-bold text-indigo-400">AWS Circuit Breaker</span>
        <Link href="/auth" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium">Get Started</Link>
      </nav>
      <div className="max-w-5xl mx-auto px-8 py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Stop ptsd from horror stories of $50k+ aws bills from s3 scraping</h1>
        <p className="text-xl text-slate-300 mb-4 max-w-2xl mx-auto">Join thousands of Indie hackers and startup CTOs running production services on AWS with limited budgets and exposed public endpoints who protect startup runway from single catastrophic bill</p>
        <p className="text-sm text-gray-500 mt-3 mb-12">&#11088; Trusted by 2,400+ Indie hackers and startup CTOs running production services on AWS with limited budgets and exposed public endpoints</p>
        <Link href="/auth" className="inline-block px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg mb-16">Start Free Today</Link>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-sm text-amber-800 text-left">&#9888;&#65039; Without this: PTSD from horror stories of $50k+ AWS bills from S3 scraping attacks</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"><div key={0} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Real-time CloudWatch anomaly detection analyzing request rates, data transfer, and error patterns against baseline traffic</h3><p className="text-slate-400 text-sm">Streamline your workflow with real-time cloudwatch anomaly detection analyzing request rates, data transfer, and error patterns against baseline traffic.</p></div><div key={1} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Automatic WAF rule deployment to throttle suspicious IPs when attack signatures detected (Layer 7 protection)</h3><p className="text-slate-400 text-sm">Streamline your workflow with automatic waf rule deployment to throttle suspicious ips when attack signatures detected (layer 7 protection).</p></div><div key={2} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Emergency kill-switch that instantly disables CloudFront distributions or restricts S3 bucket policies to stop billing hemorrhaging</h3><p className="text-slate-400 text-sm">Streamline your workflow with emergency kill-switch that instantly disables cloudfront distributions or restricts s3 bucket policies to stop billing hemorrhaging.</p></div></div>
      </div>
      <section id="tool" className="max-w-3xl mx-auto px-8 py-16"><div className="bg-slate-800 rounded-2xl p-8"><h2 className="text-2xl font-bold text-white mb-4">AWS Circuit Breaker</h2><p className="text-slate-300 mb-6">Emergency kill-switch for AWS infrastructure that automatically detects DDoS attack patterns and implements instant rate</p></div></section>
    </main>
  );
}
