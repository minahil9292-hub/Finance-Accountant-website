import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Minus } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import PageBanner from '../components/PageBanner'

const faqs = [
  { cat: 'General', q: 'Who is Tadbeer Business Consultant for?', a: 'We work with startups, freelancers, small and medium businesses and established companies that need reliable accounting, tax and advisory support.' },
  { cat: 'General', q: 'How much experience do you have?', a: 'Our team has over 10 years of experience helping hundreds of businesses manage their finances and stay compliant.' },
  { cat: 'General', q: 'Do you work with clients remotely?', a: 'Yes. Most of our work can be done online through email, WhatsApp and video calls, so you can work with us from anywhere.' },
  { cat: 'Services', q: 'Can you help me register my company?', a: 'Yes. We handle SECP registration for private limited companies, partnerships and sole proprietorships, along with NTN registration.' },
  { cat: 'Services', q: 'Do you file FBR tax returns?', a: 'Yes. We prepare and file income tax and sales tax returns and make sure all deadlines are met.' },
  { cat: 'Services', q: 'Can you manage my monthly bookkeeping?', a: 'Absolutely. We maintain your books and send you clear monthly financial reports.' },
  { cat: 'Services', q: 'Do you support new startups?', a: 'Yes. From business registration to financial setup and planning, our Startup Support service covers everything you need to begin.' },
  { cat: 'Pricing', q: 'How much do your services cost?', a: 'Our plans start from PKR 5,000 per month. Visit our Pricing page or contact us for a custom quote.' },
  { cat: 'Pricing', q: 'Are there any hidden charges?', a: 'No. Everything included in your plan is clearly listed, and any extra work is agreed with you in advance.' },
  { cat: 'Pricing', q: 'Can I change my plan later?', a: 'Yes. You can upgrade or switch your plan at any time as your business grows.' },
  { cat: 'Pricing', q: 'Is the first consultation free?', a: 'Yes. Book a free consultation and we will recommend the best solution for your business.' },
]

const tabs = ['All', 'General', 'Services', 'Pricing']

export default function FAQ() {
  const [tab, setTab] = useState('All')
  const [open, setOpen] = useState(null)
  const list = tab === 'All' ? faqs : faqs.filter((f) => f.cat === tab)
  return (
    <main>
      <PageBanner
        label="FAQ"
        title="Frequently Asked"
        highlight="Questions"
        description="Quick answers to the most common questions about our services."
        image="/images/banner_image_1.jpg"
        primaryBtn={{ to: '/contact', label: 'Book Consultation' }}
        secondaryBtn={{ to: '/services', label: 'All Services' }}
      />
      <section className="py-20">
        <div className="container max-w-4xl mx-auto px-6">
          <div className="flex flex-wrap gap-3 justify-center mb-10">
            {tabs.map((t) => (
              <button key={t} onClick={() => { setTab(t); setOpen(null) }} className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${tab === t ? 'bg-lime text-navy' : 'bg-white border border-grey-border text-navy'}`}>{t}</button>
            ))}
          </div>
          <div className="space-y-4">
            {list.map((f) => {
              const isOpen = open === f.q
              return (
                <div key={f.q} className="rounded-2xl border border-grey-border bg-white overflow-hidden">
                  <button onClick={() => setOpen(isOpen ? null : f.q)} className="w-full flex items-center justify-between p-5 text-left">
                    <span className="font-semibold text-navy">{f.q}</span>
                    <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }} className="text-lime shrink-0">
                      {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-[#5B6B7F]">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
          <div className="text-center mt-14 p-10 rounded-3xl bg-[#0A2342] text-white">
            <h2 className="text-2xl font-bold mb-4">Still have questions?</h2>
            <Link to="/contact" className="inline-block px-6 py-3 rounded-full bg-lime text-navy font-semibold">Contact Us</Link>
          </div>
        </div>
      </section>
    </main>
  )
}