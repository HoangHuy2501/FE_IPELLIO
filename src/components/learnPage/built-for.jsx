export default function BuiltFor() {
  const categories = [
    {
      title: 'Institutional & Professional',
      color: 'text-cyan-500',
      items: ['IP Lawyers', 'Accountants', 'Funds', 'Corporate Brand Teams'],
    },
    {
      title: 'Strategic Operators',
      color: 'text-cyan-500',
      items: ['Brand Investors', 'Creative Agencies', 'Serial Founders'],
    },
    {
      title: 'Independent Builders',
      color: 'text-cyan-500',
      items: ['Dormant Brand Owners', 'Entrepreneurs with Unregigstered Ideas'],
    },
  ]

  return (
    <section className="bg-slate-950 px-6 py-20 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="space-y-16">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-white">Built for Modern IP Operators</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {categories.map((category) => (
              <div key={category.title} className="space-y-4">
                <h3 className={`text-lg font-bold ${category.color}`}>{category.title}</h3>
                <ul className="space-y-2">
                  {category.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-slate-300">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-500 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
