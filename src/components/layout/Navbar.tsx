import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { id: 'about', label: 'About', href: '#about' },
    { id: 'products', label: 'Products', href: '#products' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#0A1628]/98 shadow-lg' : 'bg-[#0A1628]/95'
    } backdrop-blur-md border-b border-[#C9A84C]/10`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        <a href="#" className="flex items-center gap-2.5 no-underline">
          <div className="w-9 h-9 bg-[#C9A84C] rounded-lg flex items-center justify-center font-black text-[#0A1628] font-display text-base">
            D
          </div>
          <span className="font-display font-bold text-lg text-white tracking-tight">
            Dime<span className="text-[#C9A84C]">PLUG</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <a
              key={link.id}
              href={link.href}
              className="text-white/60 hover:text-white text-sm font-medium transition-colors no-underline"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:inline-flex bg-[#C9A84C] text-[#0A1628] px-5 py-2 rounded-lg font-display font-bold text-sm hover:bg-[#E8C96A] transition-all hover:-translate-y-0.5 no-underline"
        >
          Get in touch
        </a>

        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span className={`block w-5 h-0.5 bg-white transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-5 h-0.5 bg-white transition-all ${menuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-5 h-0.5 bg-white transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#0A1628] border-t border-white/5 px-6 py-4 flex flex-col gap-4">
          {links.map(link => (
            <a
              key={link.id}
              href={link.href}
              className="text-white/70 hover:text-white text-sm font-medium no-underline"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-[#C9A84C] text-[#0A1628] px-5 py-2.5 rounded-lg font-display font-bold text-sm text-center no-underline"
            onClick={() => setMenuOpen(false)}
          >
            Get in touch
          </a>
        </div>
      )}
    </nav>
  )
}
