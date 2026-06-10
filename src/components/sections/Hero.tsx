export default function Hero() {
  return (
    <section className="min-h-screen bg-[#0A1628] flex items-center pt-16 px-6 relative overflow-hidden">

      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A84C]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#1A6FD4]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">

        <div>
          <div className="inline-flex items-center gap-2 bg-[#C9A84C]/10 border border-[#C9A84C]/25 text-[#C9A84C] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
            <span className="w-1.5 h-1.5 bg-[#C9A84C] rounded-full animate-pulse" />
            All of our software products are powered by AI
          </div>

          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight tracking-tight mb-6">
            The plug every{' '}
            <em className="not-italic text-[#C9A84C]">business</em>{' '}
            needs to go digital.
          </h1>

          <p className="text-white/55 text-lg leading-relaxed mb-8 max-w-lg">
            DimePLUG builds software that replaces pen and paper in African businesses — starting with wholesale depots and restaurants. Simple, mobile-first, and built for the real world.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#products"
              className="inline-flex items-center gap-2 bg-[#C9A84C] text-[#0A1628] px-7 py-3.5 rounded-lg font-display font-bold text-base hover:bg-[#E8C96A] transition-all hover:-translate-y-0.5 no-underline"
            >
              See our products
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-white/65 px-7 py-3.5 rounded-lg font-medium text-base border border-white/15 hover:text-white hover:border-white/35 hover:bg-white/5 transition-all no-underline"
            >
              Talk to us
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4">

          <div className="bg-white/4 border border-white/8 rounded-2xl p-6 hover:bg-white/6 hover:border-[#C9A84C]/20 hover:translate-x-1 transition-all cursor-default">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1A6FD4]" />
              <span className="font-display font-semibold text-white text-base">Dime-Depot</span>
              <span className="ml-auto flex items-center gap-1.5 bg-[#1A6FD4]/15 text-[#5BA3F0] border border-[#1A6FD4]/20 text-xs font-bold px-3 py-1 rounded-full">
                Live
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              Stock counting, daily revenue tracking, and profit reporting for wholesale depots. Replace the notebook — forever.
            </p>
          </div>

          <div className="bg-white/4 border border-white/8 rounded-2xl p-6 hover:bg-white/6 hover:border-[#C9A84C]/20 hover:translate-x-1 transition-all cursor-default">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C9A84C]" />
              <span className="font-display font-semibold text-white text-base">Dime-Order</span>
              <span className="ml-auto flex items-center gap-1.5 bg-[#C9A84C]/10 text-[#C9A84C] border border-[#C9A84C]/20 text-xs font-bold px-3 py-1 rounded-full">
                Coming soon
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              QR ordering, live order management, and revenue analytics for restaurants, hotels and cafes. All from one mobile app.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-2">
            {[
              { num: '2', label: 'Products' },
              { num: '1', label: 'Live now' },
              
            ].map((stat, i) => (
              <div key={i} className="text-center py-5 px-3 bg-white/3 border border-white/6 rounded-xl">
                <div className="font-display font-bold text-2xl text-[#C9A84C] leading-none">{stat.num}</div>
                <div className="text-white/40 text-xs mt-1.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
