import { useState } from 'react'
import { ChevronDown, Plus } from 'lucide-react'
import { faqs } from '../data'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="section bg-white">
      <div className="section-container max-w-3xl">
        <div className="section-heading">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy mb-4">
            Frequently Asked Questions
          </h2>
          <p className="max-w-2xl mx-auto">
            Find answers to common questions about our services and approach.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-grey-border shadow-card p-4 sm:p-6">
          {faqs.map((faq, i) => (
            <div key={i} className={`faq-item ${openIndex === i ? 'open' : ''}`}>
              <button
                className="faq-question"
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                aria-expanded={openIndex === i}
              >
                <span>{faq.question}</span>
                {openIndex === i ? (
                  <ChevronDown size={20} className="text-lime flex-shrink-0" />
                ) : (
                  <Plus size={20} className="text-lime flex-shrink-0" />
                )}
              </button>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}