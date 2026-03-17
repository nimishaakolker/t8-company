export function Footer() {
  const links = {
    Company: ['About', 'Careers', 'Blog', 'Press'],
    Product: ['Features', 'Pricing', 'Security', 'Enterprise'],
    Support: ['Help Centre', 'Privacy', 'Terms', 'Contact'],
  }
  return (
    <footer className="mt-12 border-t border-[#d4c4b5] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-6">
          <div className="col-span-2 sm:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-[#4a3728] flex items-center justify-center">
                <span className="text-[#e0d8cf] font-black text-[10px]">T8</span>
              </div>
              <span className="font-black text-[#4a3728]">throne8</span>
            </div>
            <p className="text-xs text-[#9d8876] leading-relaxed">
              AI-powered professional networking built for scale and security.
            </p>
          </div>
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <p className="text-[10px] font-bold text-[#9d8876] uppercase tracking-widest mb-3">{heading}</p>
              <ul className="space-y-2">
                {items.map((l) => (
                  <li key={l}><a href="#" className="text-sm text-[#6b5847] hover:text-[#4a3728] transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-6 border-t border-[#e8ddd4] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#9d8876]">
          <p>© {new Date().getFullYear()} Thronet Technology Private Limited. All rights reserved.</p>
          <p>Made with ♥ in Bhopal, India</p>
        </div>
      </div>
    </footer>
  )
}
