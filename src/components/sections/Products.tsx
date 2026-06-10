const depotFeatures = [
  'Daily stock entry with overstock protection',
  'Automatic revenue calculation per supplier',
  'Real profit/loss reports',
  'AI suggestions for pricing and restocking',
  'Weekly and monthly analytics reports',
  'Full control of your business from your phone, tablet, or computer from anywhere',
]

const orderFeatures = [
  'QR codes for every table, room, or delivery zone',
  'Customers order from their phone — no app download',
  'Live order dashboard for your staff',
  'Digital menu with real-time availability',
  'Daily revenue and bestseller analytics',
  'Dine-in and delivery from one system',
]

export default function Products() {
  return (
    <section id="products" className="py-28 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-xs font-bold uppercase tracking-widest text-[#C9A84C] mb-4">
            Our Products
          </p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[#0A1628] leading-tight tracking-tight mb-4">
            Software built for your business.
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed max-w-xl mx-auto">
            Each DimePLUG product targets a specific business type with a focused set of tools. No bloat. No complexity. Just what you need to run better.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300">
            <div className="bg-gradient-to-br from-[#0A1628] to-[#1A3A6B] p-10">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#1A6FD4] rounded-xl flex items-center justify-center font-display font-black text-white text-base">
                    D
                  </div>
                  <span className="font-display font-bold text-white text-lg">Dime-Depot</span>
                </div>
                <span className="bg-[#1A6FD4]/20 text-[#6DB8FF] border border-[#1A6FD4]/30 text-xs font-bold px-3 py-1.5 rounded-full">
                  Live
                </span>
              </div>
              <h3 className="font-display font-bold text-2xl text-white leading-snug mb-3">
                Run your wholesale depot from your phone.
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                No more notebooks. No more end-of-day guessing. Dime-Depot tracks your stock, calculates your revenue, and shows your real profit — automatically.
              </p>
            </div>

            <div className="p-10">
              <ul className="space-y-3 mb-8">
                {depotFeatures.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="w-5 h-5 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="https://dime-depot.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#1A6FD4] text-white px-6 py-3 rounded-lg font-display font-bold text-sm hover:bg-[#1560BF] hover:-translate-y-0.5 transition-all no-underline"
              >
                See more about Dime-Depot
              </a>
            </div>
          </div>

          <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300 relative">
            <div className="bg-gradient-to-br from-[#1A1005] to-[#3D2C0D] p-10">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#C9A84C] rounded-xl flex items-center justify-center font-display font-black text-[#0A1628] text-base">
                    O
                  </div>
                  <span className="font-display font-bold text-[#E8C96A] text-lg">Dime-Order</span>
                </div>
                <span className="bg-[#C9A84C]/15 text-[#C9A84C] border border-[#C9A84C]/25 text-xs font-bold px-3 py-1.5 rounded-full">
                  Coming soon
                </span>
              </div>
              <h3 className="font-display font-bold text-2xl text-[#E8C96A] leading-snug mb-3">
                Run your entire restaurant from your phone.
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">
                QR ordering, live order management, staff control, and revenue analytics — all in one mobile app for restaurants, hotels, cafes, and bars.
              </p>
            </div>

            <div className="p-10">
              <ul className="space-y-3 mb-8">
                {orderFeatures.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="w-5 h-5 bg-[#FFF8E7] text-[#9A6B1A] rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="https://dime-order.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#C9A84C] text-[#0A1628] px-6 py-3 rounded-lg font-display font-bold text-sm hover:bg-[#E8C96A] hover:-translate-y-0.5 transition-all no-underline"
              >
                Learn more
              </a>
            </div>

            <div className="absolute inset-0 bg-black/65 backdrop-blur-sm rounded-3xl flex flex-col items-center justify-center gap-3">
              <span className="bg-[#C9A84C] text-[#0A1628] px-6 py-2.5 rounded-full font-display font-bold text-sm">
                Coming very soon
              </span>
              <span className="text-white/50 text-sm">Currently in final development</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
