import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'

export default function ContactInfo() {
  const items = [
    { icon: Phone, label: 'Phone', value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s/g, '')}` },
    { icon: Mail, label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: MapPin, label: 'Address', value: CONTACT.address },
    { icon: Clock, label: 'Working Hours', value: CONTACT.hours },
  ]
  return (
    <div>
      <p className="text-lime font-semibold text-sm tracking-widest">GET IN TOUCH</p>
      <h2 className="text-3xl font-bold text-navy mt-2">Let's Talk About Your Business</h2>
      <p className="text-slate-500 mt-3 mb-6">Book a free consultation. We reply within 24 hours.</p>
      <div className="flex flex-col gap-4">
        {items.map((it) => {
          const Icon = it.icon
          const inner = (
            <div className="flex items-center gap-4 p-4 rounded-xl bg-white border border-navy/10">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: 'rgba(126,211,72,0.18)' }}>
                <Icon size={20} color="#3E9A14" />
              </div>
              <div>
                <p className="text-xs text-slate-500">{it.label}</p>
                <p className="font-bold text-navy">{it.value}</p>
              </div>
            </div>
          )
          return it.href ? <a key={it.label} href={it.href}>{inner}</a> : <div key={it.label}>{inner}</div>
        })}
      </div>
      <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-block mt-6 px-6 py-3 rounded-full font-bold text-navy" style={{ background: '#7ED348' }}>Chat on WhatsApp</a>
    </div>
  )
}