import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'
import { FadeUp } from '../components/animations'
import PageBanner from '../components/PageBanner'

const services = ['Accounting & Bookkeeping', 'Tax Filing & Compliance', 'Company Registration', 'Financial Advisory', 'Startup Support', 'SME Growth', 'Other']

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!form.name) er.name = 'Required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = 'Valid email required'
    if (!form.phone) er.phone = 'Required'
    if (!form.message) er.message = 'Required'
    setErrors(er)
    if (Object.keys(er).length) return
    setSent(true)
  }
  if (sent) return (
    <div className="py-20 text-center">
      <div className="container max-w-4xl mx-auto px-6 p-10 rounded-3xl bg-white shadow-[0_12px_30px_rgba(10,35,66,0.08)]">
        <p className="text-green-600 font-bold text-lg">Thank you! We will contact you soon.</p>
        <button onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', service: '', message: '' }) }} className="mt-4 text-navy underline">Send another message</button>
      </div>
    </div>
  )
  return (
    <main>
      <PageBanner
        label="CONTACT US"
        title="Let's Talk About Your"
        highlight="Business"
        description="Book a free consultation or send us a message. We usually reply within 24 hours."
        image="/images/banner_image_1.jpg"
        primaryBtn={{ to: '/services', label: 'All Services' }}
        secondaryBtn={{ to: '/about', label: 'About Us' }}
      />
      <section className="py-20">
        <div className="container max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-10">
          <form onSubmit={submit} className="p-8 rounded-3xl bg-white shadow-[0_12px_30px_rgba(10,35,66,0.08)]">
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <label className="text-sm font-semibold text-navy">Full Name *<input value={form.name} onChange={set('name')} className="mt-1 w-full px-4 py-3 rounded-xl border border-grey-border" />{errors.name && <span className="text-red-500 text-xs">{errors.name}</span>}</label>
              <label className="text-sm font-semibold text-navy">Email *<input value={form.email} onChange={set('email')} className="mt-1 w-full px-4 py-3 rounded-xl border border-grey-border" />{errors.email && <span className="text-red-500 text-xs">{errors.email}</span>}</label>
            </div>
            <label className="text-sm font-semibold text-navy block mb-4">Phone *<input value={form.phone} onChange={set('phone')} className="mt-1 w-full px-4 py-3 rounded-xl border border-grey-border" />{errors.phone && <span className="text-red-500 text-xs">{errors.phone}</span>}</label>
            <label className="text-sm font-semibold text-navy block mb-4">Service<select value={form.service} onChange={set('service')} className="mt-1 w-full px-4 py-3 rounded-xl border border-grey-border"><option value="">Select</option>{services.map((s) => <option key={s}>{s}</option>)}</select></label>
            <label className="text-sm font-semibold text-navy block mb-4">Message *<textarea rows={4} value={form.message} onChange={set('message')} className="mt-1 w-full px-4 py-3 rounded-xl border border-grey-border" />{errors.message && <span className="text-red-500 text-xs">{errors.message}</span>}</label>
            <button type="submit" className="px-6 py-3 rounded-full bg-lime text-navy font-semibold">Send Message</button>
          </form>
          <div className="space-y-4">
            {[
              { icon: Phone, label: 'Phone', value: '+92 3XX XXXXXXX' },
              { icon: Mail, label: 'Email', value: 'info@tadbeer.com' },
              { icon: MapPin, label: 'Office Address', value: '[Your office address here]' },
              { icon: Clock, label: 'Working Hours', value: 'Mon - Sat, 9:00 AM to 6:00 PM' },
            ].map((it) => {
              const Icon = it.icon
              return (
                <div key={it.label} className="flex items-center gap-4 p-5 rounded-2xl bg-white shadow-[0_8px_20px_rgba(10,35,66,0.06)]">
                  <span className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: 'rgba(126,211,72,0.18)' }}><Icon size={20} color="#3E9A14" /></span>
                  <div><p className="text-xs text-[#5B6B7F]">{it.label}</p><p className="font-bold text-navy">{it.value}</p></div>
                </div>
              )
            })}
            <a href="https://wa.me/923000000000" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-lime text-navy font-semibold"><MessageCircle size={18} /> Chat on WhatsApp</a>
          </div>
        </div>
        <div className="container max-w-6xl mx-auto px-6 mt-10">
          <FadeUp>
            <div className="rounded-3xl overflow-hidden shadow-[0_12px_30px_rgba(10,35,66,0.08)] border border-grey-border h-[300px] md:h-[420px]">
              <iframe
                src="https://maps.google.com/maps?q=30.6642944,73.1086848&z=15&output=embed"
                title="Tadbeer Business Consultant Location"
                loading="lazy"
                allowFullScreen
                style={{ border: 0 }}
                className="w-full h-full"
              />
            </div>
            <div className="text-center mt-6">
              <a href="https://www.google.com/maps/search/?api=1&query=30.6642944,73.1086848" target="_blank" rel="noopener noreferrer" className="inline-block px-6 py-3 rounded-full bg-[#7ED348] text-navy font-semibold">Get Directions</a>
            </div>
          </FadeUp>
        </div>
      </section>
    </main>
  )
}