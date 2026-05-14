export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Legal &amp; Compliance
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-5">
          Scan Contractor Invoices for{' '}
          <span className="text-[#58a6ff]">Tax Compliance Issues</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Upload contractor invoices and get instant AI-powered compliance reports. Catch missing tax info, misclassifications, and regulatory red flags before they become costly problems.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Scanning — $15/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No credit card required for trial. Cancel anytime.</p>
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {[
            { icon: '🔍', title: 'Missing Tax Info', desc: 'Detects absent EIN, VAT numbers, and required tax identifiers on every invoice.' },
            { icon: '⚠️', title: 'Classification Flags', desc: 'Spots worker misclassification risks that could trigger IRS or DOL audits.' },
            { icon: '📋', title: 'Audit-Ready Reports', desc: 'Export compliance reports as PDF for your audit trail and legal records.' }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{f.icon}</div>
              <h3 className="font-semibold text-white mb-1">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$15</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited invoice scans',
              'AI compliance analysis',
              'Missing tax ID detection',
              'Worker classification checks',
              'PDF export for audit trails',
              'Email compliance summaries'
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: 'What file formats are supported?',
              a: 'You can upload PDF, PNG, JPG, and TIFF invoice files. Our AI extracts and analyzes all relevant compliance data automatically.'
            },
            {
              q: 'Which compliance standards does it check?',
              a: 'The scanner checks against IRS 1099 requirements, W-9 rules, worker classification guidelines (IRS 20-factor test), and common state-level contractor regulations.'
            },
            {
              q: 'Is my invoice data kept private?',
              a: 'Yes. Uploaded invoices are processed securely, never shared with third parties, and deleted from our servers after analysis is complete.'
            }
          ].map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
              <p className="text-sm text-[#8b949e]">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] pb-8">
        &copy; {new Date().getFullYear()} Contractor Invoice Compliance Scanner. All rights reserved.
      </footer>
    </main>
  )
}
