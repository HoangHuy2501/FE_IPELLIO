export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="space-y-8">
          {/* Navigation */}
          <div className="flex flex-wrap gap-6 text-sm">
            <a href="#" className="text-slate-400 hover:text-white">
              ABOUT
            </a>
            <a href="#" className="text-slate-400 hover:text-white">
              MODULES
            </a>
            <a href="#" className="text-slate-400 hover:text-white">
              SECURITY
            </a>
            <a href="#" className="text-slate-400 hover:text-white">
              LEGAL
            </a>
            <a href="#" className="text-slate-400 hover:text-white">
              CONTACT
            </a>
          </div>

          {/* Bottom */}
          <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 sm:flex-row">
            <p className="text-xs text-slate-500">© 2024 IPELLIO Inc. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-500 hover:text-white">
                <span className="sr-only">Twitter</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.45 7-0.27 7-2V7.13A10.91 10.91 0 0023 3z" />
                </svg>
              </a>
              <a href="#" className="text-slate-500 hover:text-white">
                <span className="sr-only">LinkedIn</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a href="#" className="text-slate-500 hover:text-white">
                <span className="sr-only">Instagram</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2" />
                  <path d="M12 16a4 4 0 100-8 4 4 0 000 8z" fill="currentColor" />
                  <circle cx="18" cy="6" r="1" fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
