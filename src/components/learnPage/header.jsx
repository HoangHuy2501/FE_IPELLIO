import Logo from '/public/image/logo.jpg'
export default function Header({ onShowForm }) {

  return (
    <header className="w-full border-b border-slate-800 bg-slate-950">
      <div className="mx-auto max-w-7xl px-6 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-11 items-center justify-center rounded">
              <span className="">
                <img src={Logo} alt="IPELLIO Logo" className='h-full w-full object-contain' />
              </span>
            </div>
            <span className="text-xl font-bold text-white">IPELLIO</span>
          </div>

          <nav className="hidden gap-8 md:flex">
            <a href="#" className="text-sm text-slate-300 hover:text-white">
              Platform
            </a>
            <a href="#" className="text-sm text-slate-300 hover:text-white">
              Modules
            </a>
            <a href="#" className="text-sm text-slate-300 hover:text-white">
              Intelligence
            </a>
            <a href="#" className="text-sm text-slate-300 hover:text-white">
              Enterprise
            </a>
          </nav>
          <div className='flex gap-4'>
            <button className="rounded border border-cyan-500 bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-600" onClick={onShowForm}>
              Join
            </button>
            <button className="rounded border border-cyan-500 bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-600">
            Request Access
          </button>
          </div>
          
        </div>
      </div>
    </header>
  )
}
