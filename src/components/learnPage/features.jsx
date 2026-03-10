export default function Features() {
  const features = [
    {
      title: 'MINE',
      description: 'Discover, upload and leverage IP source jurisdictions.',
      icon: '≋',
    },
    {
      title: 'VALUE',
      description: 'Determine structured brand and trademark valuations.',
      icon: '◇',
    },
    {
      title: 'GOVERN',
      description: 'Manage renewals, filings and compliance to new systems.',
      icon: '⊞',
    },
    {
      title: 'MARKET',
      description: 'List, license and transact IP assets securely.',
      icon: '⟳',
    },
  ]

  return (
    <section className="bg-slate-950 px-6 py-20 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="space-y-16">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-white">The IPELLIO Platform</h2>
            <div className="mx-auto mt-4 h-1 w-16 bg-cyan-500" />
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature,index) => (  
              <div key={feature.title} className={`rounded-lg border border-slate-800 bg-slate-900 p-8 animate-slideUp hover:bg-slate-800 [animation-delay:${index * 0.2}s]  hover:animate-pulse`}>
                <div className="mb-4 text-4xl text-cyan-500">{feature.icon}</div>
                <h3 className="mb-3 text-lg font-bold text-white">{feature.title}</h3>
                <p className="text-sm text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
