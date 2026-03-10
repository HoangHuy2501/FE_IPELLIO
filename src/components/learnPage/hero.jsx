import InformationReport from "./informationReport"
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-6 py-20 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 lg:items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-balance text-5xl font-bold leading-tight text-white lg:text-6xl">
                Build a Brand That
                <br />
                <span className="text-cyan-500">Actually</span> Exist
              </h1>
            </div>

            <p className="text-lg text-slate-300">
              IPELLIO is a unified SaaS platform for discovering, valuing, governing and monetizing intellectual property. Real-time validation against global databases.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <button className="rounded bg-cyan-500 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-600 animate-slideUp hover:animate-none">
                REQUEST ACCESS
              </button>
              <button className="rounded bg-inherit border border-slate-600 px-6 py-3 font-semibold text-white animate-slideUp hover:border-slate-400 hover:animate-none">
                EXPLORE PLATFORM
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center lg:justify-end animate-slideUp">
            <div className="relative w-full max-w-md rounded-2xl bg-gradient-to-br from-slate-700 to-slate-800 p-8">
              {/* Mock screenshot */}
              {/* <div className="space-y-4 rounded-lg bg-slate-600 p-6">
                <div className="flex items-center justify-between">
                  <div className="h-2 w-20 rounded bg-slate-500" />
                  <div className="h-2 w-2 rounded-full bg-slate-500" />
                </div>
                <div className="space-y-2">
                  <div className="h-3 w-3/4 rounded bg-slate-500" />
                  <div className="h-3 w-1/2 rounded bg-slate-500" />
                </div>
                <div className="space-y-2">
                  <div className="h-2 w-full rounded bg-slate-500" />
                  <div className="h-2 w-full rounded bg-slate-500" />
                  <div className="h-2 w-3/4 rounded bg-slate-500" />
                </div>
                <div className="pt-4">
                  <div className="space-y-1">
                    <div className="h-2 w-full rounded bg-slate-500" />
                    <div className="h-2 w-full rounded bg-slate-500" />
                    <div className="h-2 w-1/3 rounded bg-slate-500" />
                  </div>
                </div>
              </div> */}
                <InformationReport />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
