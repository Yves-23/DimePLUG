const cards = [
  {
    icon: '📱',
    color: 'bg-blue-50 text-blue-600',
    title: 'Mobile-first',
    desc: 'Built for phones, not desktops. Your business runs from your pocket.',
  },
  {
    icon: '⚡',
    color: 'bg-[#FFF8E7] text-[#9A6B1A]',
    title: 'Fast to start',
    desc: 'Live in under an hour. No IT team, no training week, no developer needed.',
  },
  {
    icon: '🔒',
    color: 'bg-[#EEF1F8] text-[#0A1628]',
    title: 'Secure and reliable',
    desc: 'Your data is safe, always available, and backed up automatically.',
  },
  {
    icon: '📊',
    color: 'bg-[#EDFAF3] text-[#0D7A4A]',
    title: 'Real numbers',
    desc: 'Accurate revenue, stock, and profit data — every day, automatically.',
  },
]

export default function About() {
  return (
    <section id="about" className="py-28 px-6 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">

        <div>
          <p className="text-xs font-bold tracking-widest text-[#C9A84C] mb-4">
            About DimePLUG
          </p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[#0A1628] leading-tight tracking-tight mb-6">
            We build the plug for African businesses.
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            Most businesses in Africa still run on notebooks, memory, and guesswork. DimePLUG changes that — one product at a time. We build simple, affordable, mobile-first software that gives business owners real control over their operations, their numbers, and their growth.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5">
          {cards.map((card, i) => (
            <div key={i} className="bg-gray-50 border border-gray-100 rounded-2xl p-6 hover:shadow-md transition-shadow">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-4 ${card.color}`}>
                {card.icon}
              </div>
              <h4 className="font-display font-semibold text-gray-900 text-sm mb-2">{card.title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
