export default function Infrastructure() {
  const tiers = [
    { name: 'Operator', features: [
        {
            id:1,
            title: 'Generate AI brand name suggestions',
        },{
            id:2,
            title: 'Basic trademark check (IP Australia)'
        },{
            id:3,
            title: 'Domain availability check'
        },{
            id:4,
            title: 'AI logo and wordmark suggestions'
        },{
            id:5,
            title: 'Simple brand description generator)'
        },{
            id:6,
            title: 'Download basic brand report'
        }
    ] },
    { name: 'Professional', features: [{
        id:1,
        title: 'Advanced brand name generation'
    },{
        id:2,
        title: 'Trademark check across IP Australia + US IP databases'
    },{
        id:3,
        title: 'Business name availability check'
    },{
        id:4,
        title: 'Domain availability suggestions'
    },{
        id:5,
        title: 'Domain availability suggestions'
    },{
        id:6,
        title: 'AI-generated logo & wordmark concepts'
    },{
        id:7,
        title: 'Detailed brand report'
    },{
        id:8,
        title: 'Multiple brand options comparison'
    }] },
    { name: 'Enterprise', features: [{
        id:1,
        title: 'Bulk brand generation'
    },{
        id:2,
        title: 'Advanced trademark analysis (AU + US)'
    },{
        id:3,
        title: 'Brand similarity detection'
    },{
        id:4,
        title:'Domain strategy suggestions'
    },{
        id:5,
        title:'Custom AI logo system'
    },{
        id:4,
        title:'Full brand identity reports'
    },{
        id:4,
        title:'Team collaboration'
    },{
        id:4,
        title:'API access for automation'
    }] },
  ]

  return (
    <section className="bg-slate-950 px-6 py-20 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="space-y-16">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-white">Enterprise-Grade Infrastructure</h2>
          </div>

          <div className="grid gap-px bg-slate-800 lg:grid-cols-3 overflow-hidden rounded-lg">
            {tiers.map((tier) => (
              <div key={tier.name} className="bg-slate-900 p-8">
                <h3 className="text-center text-xl font-bold text-white">{tier.name}</h3>
                <div className="mt-8 border border-slate-700 rounded-lg overflow-hidden">
  <ul>
    {tier.features.map((feature) => (
      <li
        key={feature.id}
        className="flex items-center gap-3  px-4 py-3 text-sm text-slate-400 last:border-none"
      >
        <span className="h-2 w-2 rounded-full bg-cyan-500"></span>
        {feature.title}
      </li>
    ))}
  </ul>
</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
