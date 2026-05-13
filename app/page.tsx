export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          For YouTube Creators with 10k+ Subscribers
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          A/B Test Your YouTube{" "}
          <span className="text-[#58a6ff]">Thumbnails Automatically</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Stop guessing which thumbnail wins. ThumbnailTest rotates your thumbnails, tracks real CTR data, and automatically promotes the winner — while you sleep.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-8 py-4 rounded-lg transition-colors duration-200"
        >
          Start A/B Testing — $15/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No contracts.</p>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-2xl mb-3">🔄</div>
            <h3 className="text-white font-semibold mb-2">Auto-Rotate Thumbnails</h3>
            <p className="text-[#8b949e] text-sm">Cron jobs swap your thumbnails on a schedule via the YouTube Data API — fully automated.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-2xl mb-3">📊</div>
            <h3 className="text-white font-semibold mb-2">Real CTR Analytics</h3>
            <p className="text-[#8b949e] text-sm">Track impressions, clicks, and CTR for each thumbnail variant with side-by-side comparisons.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-2xl mb-3">🏆</div>
            <h3 className="text-white font-semibold mb-2">Automatic Winner Selection</h3>
            <p className="text-[#8b949e] text-sm">Once statistical significance is reached, the winning thumbnail is locked in automatically.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold text-white text-center mb-10">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <p className="text-[#8b949e] mb-8">per month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited A/B tests",
              "Up to 50 videos tracked",
              "YouTube Data API integration",
              "Automated thumbnail rotation",
              "CTR dashboard & analytics",
              "Auto winner promotion",
              "Email alerts on test completion"
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span>
                {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg py-4 rounded-lg transition-colors duration-200"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">How does thumbnail rotation work?</h3>
            <p className="text-[#8b949e] text-sm">We use the YouTube Data API to swap your video thumbnail on a configurable schedule. You upload 2–4 thumbnail variants, and our system rotates them automatically while collecting CTR data from YouTube Analytics.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">Do I need a YouTube channel with 10k subscribers?</h3>
            <p className="text-[#8b949e] text-sm">Yes. YouTube's API provides meaningful impression and CTR data starting around 10k subscribers. Below that threshold, sample sizes are too small for statistically significant results.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">Can I cancel anytime?</h3>
            <p className="text-[#8b949e] text-sm">Absolutely. Cancel your subscription at any time from your billing portal. No questions asked, no cancellation fees.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] py-8 text-center text-[#8b949e] text-sm">
        <p>© {new Date().getFullYear()} ThumbnailTest. All rights reserved.</p>
      </footer>
    </main>
  )
}
