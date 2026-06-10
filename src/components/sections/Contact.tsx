import { useState } from 'react'

interface FormData {
  name: string
  contact: string
  interest: string
  message: string
}

export default function Contact() {
  const [form, setForm] = useState<FormData>({
    name: '',
    contact: '',
    interest: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    setLoading(false)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setForm({ name: '', contact: '', interest: '', message: '' })
    }, 3000)
  }

  return (
    <section id="contact" className="py-28 px-6 bg-[#0A1628] relative overflow-hidden">

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent" />

      <div className="max-w-2xl mx-auto text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-[#C9A84C] mb-4">
          Contact
        </p>
        <h2 className="font-display font-bold text-4xl md:text-5xl text-white leading-tight tracking-tight mb-4">
          Ready to plug in?
        </h2>
        <p className="text-white/50 text-lg leading-relaxed mb-12">
          Whether you want to try Dime-Depot, get notified when Dime-Order launches, or just ask a question — we want to hear from you.
        </p>

        <form onSubmit={handleSubmit} className="text-left flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-white/50 text-sm font-medium">Your name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="bg-white/5 border border-white/10 text-white placeholder-white/25 px-4 py-3 rounded-lg text-sm outline-none focus:border-[#C9A84C]/50 transition-colors"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-white/50 text-sm font-medium">Phone or email</label>
              <input
                type="text"
                name="contact"
                value={form.contact}
                onChange={handleChange}
                placeholder="+250 7XX XXX XXX"
                required
                className="bg-white/5 border border-white/10 text-white placeholder-white/25 px-4 py-3 rounded-lg text-sm outline-none focus:border-[#C9A84C]/50 transition-colors"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-white/50 text-sm font-medium">I am interested in</label>
            <select
              name="interest"
              value={form.interest}
              onChange={handleChange}
              className="bg-white/5 border border-white/10 text-white px-4 py-3 rounded-lg text-sm outline-none focus:border-[#C9A84C]/50 transition-colors"
            >
              <option value="" className="bg-[#0A1628]">Select a product...</option>
              <option value="depot" className="bg-[#0A1628]">Dime-Depot — Wholesale depot management</option>
              <option value="order" className="bg-[#0A1628]">Dime-Order — Smart ordering system</option>
              <option value="both" className="bg-[#0A1628]">Both products</option>
              <option value="other" className="bg-[#0A1628]">Something else</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-white/50 text-sm font-medium">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us about your business and what you need..."
              rows={4}
              className="bg-white/5 border border-white/10 text-white placeholder-white/25 px-4 py-3 rounded-lg text-sm outline-none focus:border-[#C9A84C]/50 transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading || submitted}
            className={`self-start inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-display font-bold text-sm transition-all ${
              submitted
                ? 'bg-green-500 text-white cursor-default'
                : loading
                ? 'bg-[#C9A84C]/60 text-[#0A1628] cursor-not-allowed'
                : 'bg-[#C9A84C] text-[#0A1628] hover:bg-[#E8C96A] hover:-translate-y-0.5'
            }`}
          >
            {submitted ? 'Message sent!' : loading ? 'Sending...' : 'Send message'}
          </button>
        </form>

        <div className="flex items-center gap-4 my-8 text-white/20 text-sm">
          <div className="flex-1 h-px bg-white/8" />
          or reach us directly
          <div className="flex-1 h-px bg-white/8" />
        </div>

        <a
          href="mailto:hello@dimeplug.com"
          className="inline-flex items-center gap-2 text-[#C9A84C] hover:text-[#E8C96A] text-base font-medium transition-colors no-underline"
        >
          dyves.habinezangabo23@gmail.com
        </a>
      </div>
    </section>
  )
}
