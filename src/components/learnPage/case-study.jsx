export default function CaseStudy() {
  return (
    <section className="bg-slate-950 px-6 py-20 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="space-y-16">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-white">Unlock Hidden Brand Equity</h2>
            <p className="mt-4 text-lg text-slate-400">Identify, quantify and structure your ownership correctly.</p>
          </div>

          <div className="flex justify-around items-stretch gap-8">
            {/* Left Content */}
            <div className="w-1/2">
              <div>
                <p className="text-sm font-bold text-cyan-500">CASE STUDY: COFFEE BRAND</p>
                <h3 className="mt-2 text-3xl font-bold italic text-white">"Veloce Brew"</h3>
              </div>

              <div className="space-y-4">
                <div className="space-y-2 border-l-2 border-cyan-500 pl-4">
                  <p className="text-sm text-slate-400">Trademark Status</p>
                  <div className="flex items-center justify-between rounded bg-slate-900 px-4 py-3">
                    <span className="text-white">Status: Active</span>
                    <span className="text-xs font-bold text-cyan-500">VIEW ALL</span>
                  </div>
                </div>

                <div className="space-y-2 border-l-2 border-cyan-500 pl-4">
                  <p className="text-sm text-slate-400">Domain (s used)</p>
                  <div className="flex items-center justify-between rounded bg-slate-900 px-4 py-3">
                    <span className="text-white">velocebrew.com</span>
                    <span className="text-xs font-bold text-cyan-500">VIEW ALL</span>
                  </div>
                </div>

                <div className="space-y-2 border-l-2 border-cyan-500 pl-4">
                  <p className="text-sm text-slate-400">Class 30 Registration</p>
                  <div className="flex items-center justify-between rounded bg-slate-900 px-4 py-3">
                    <span className="text-white">Submitted</span>
                    <span className="text-xs font-bold text-cyan-500">CLAIM TO FILE</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-slate-400">
                "We used IPELLIO to find a name for our premium espresso bar. Within 24 hours, it showed 'Veloce Brew' was available. Everything was legally sound on all fronts. IPELLIO took out all of the 'guess-work', guesswork for our coffeehouse business in AU or US."
              </p>
            </div>

            {/* Right Card */}
            <div className="flex justify-center w-1/2 ">
              <div className="w-full max-w-sm h-auto rounded-2xl bg-white p-8">
              <div className="translate-y-1/2">
                <div className="flex items-center justify-center rounded-full bg-slate-950 p-8 mb-6">
                  <span className="text-4xl">⚡</span>
                </div>
                <h4 className="text-center text-2xl font-bold text-slate-950">VELOCE</h4>
                <p className="text-center text-sm text-slate-600">PREMIUM BREW</p>
              </div>
                
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
