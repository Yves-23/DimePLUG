export default function Footer() {
  const links = [
    { id: 'about', label: 'About', href: '#about' },
    { id: 'products', label: 'Products', href: '#products' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ]

  return (
    <footer className="bg-[#060E1C] border-t border-white/4 px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-8 pb-8 border-b border-white/6">
          <a href="#" className="flex items-center gap-2.5 no-underline">
            <div className="w-9 h-9 bg-[#C9A84C] rounded-lg flex items-center justify-center font-black text-[#0A1628] font-display text-base">
              D
            </div>
            <span className="font-display font-bold text-lg text-white tracking-tight">
              Dime <span className="text-[#C9A84C]">PLUG</span>
            </span>
          </a>
          <div className="flex gap-8">
            {links.map(link => (
              <a
                key={link.id}
                href={link.href}
                className="text-white/40 hover:text-white/70 text-sm transition-colors no-underline"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <span className="text-white/25 text-sm">
            © 2026 Dime Plug. All rights reserved. Built in Rwanda 🇷🇼
          </span>
          <div className="flex gap-3">
            <span className="bg-[#1A6FD4]/15 text-[#5BA3F0] text-xs font-semibold px-3 py-1 rounded">
              Dime-Depot
            </span>
            <span className="bg-[#C9A84C]/10 text-[#C9A84C] text-xs font-semibold px-3 py-1 rounded">
              Dime-Order
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
