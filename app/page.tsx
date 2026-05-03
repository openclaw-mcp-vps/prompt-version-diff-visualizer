export default function Home() {
  const faqs = [
    {
      q: 'What makes PromptDiff different from a regular diff tool?',
      a: 'PromptDiff is built specifically for AI prompts. It highlights character-level changes, predicts how edits affect model performance, and correlates diffs with your A/B test results — all in one place.'
    },
    {
      q: 'Which AI providers are supported?',
      a: 'PromptDiff works with OpenAI, Anthropic, Mistral, and any OpenAI-compatible API. Connect your key and start tracking prompt versions immediately.'
    },
    {
      q: 'Can I cancel my subscription at any time?',
      a: 'Yes. Cancel anytime from your billing portal. You keep access until the end of your billing period with no hidden fees.'
    }
  ]

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-24">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For AI &amp; Prompt Engineers
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          See exactly what changed<br />
          <span className="text-[#58a6ff]">between prompt versions</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-10">
          Character-level diff visualization, AI performance impact prediction, and A/B test correlation — purpose-built for prompt engineering teams.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start for $15/mo
          </a>
          <a
            href="#how-it-works"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-base"
          >
            See how it works
          </a>
        </div>
        {/* Mini diff preview */}
        <div id="how-it-works" className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left font-mono text-sm">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]"></span>
            <span className="w-3 h-3 rounded-full bg-[#febc2e]"></span>
            <span className="w-3 h-3 rounded-full bg-[#28c840]"></span>
            <span className="ml-2 text-[#8b949e] text-xs">prompt_v2.txt vs prompt_v3.txt</span>
          </div>
          <div className="space-y-1">
            <div className="bg-[#3d1f1f] text-[#ff7b72] px-3 py-1 rounded">- You are a helpful assistant. Answer concisely.</div>
            <div className="bg-[#1a3a1f] text-[#56d364] px-3 py-1 rounded">+ You are an expert assistant. Answer <span className="bg-[#2ea04326] font-bold">clearly and</span> concisely.</div>
            <div className="text-[#8b949e] px-3 py-1">  Always cite your sources when possible.</div>
            <div className="bg-[#1a3a1f] text-[#56d364] px-3 py-1 rounded">+ Prefer bullet points for lists of three or more items.</div>
          </div>
          <div className="mt-4 pt-4 border-t border-[#30363d] flex gap-6 text-xs text-[#8b949e]">
            <span>+2 lines &nbsp; -1 line &nbsp; 3 chars modified</span>
            <span className="text-[#58a6ff] ml-auto">Predicted impact: +12% clarity score</span>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Simple, transparent pricing</h2>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white font-bold text-xl">Pro</span>
            <span className="bg-[#58a6ff] text-[#0d1117] text-xs font-bold px-2 py-1 rounded">MOST POPULAR</span>
          </div>
          <div className="mb-6">
            <span className="text-4xl font-bold text-white">$15</span>
            <span className="text-[#8b949e]">/month</span>
          </div>
          <ul className="space-y-3 mb-8 text-sm">
            {[
              'Unlimited prompt versions',
              'Character-level diff visualization',
              'AI performance impact prediction',
              'A/B test result correlation',
              'All AI providers supported',
              'Version history export'
            ].map((f) => (
              <li key={f} className="flex items-center gap-3">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get started
          </a>
          <p className="text-center text-xs text-[#8b949e] mt-3">Cancel anytime. No hidden fees.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently asked questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] border-t border-[#30363d] pt-8">
        &copy; {new Date().getFullYear()} PromptDiff. Built for prompt engineers.
      </footer>
    </main>
  )
}
