import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function FAQItem({ question, answer, index = 0 }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div
      className="border-b border-gray-200 last:border-0"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <button
        className="w-full flex items-center justify-between py-5 text-left group"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span className="text-base font-semibold text-gray-900 group-hover:text-brand-600 transition-colors pr-4">
          {question}
        </span>
        <ChevronDown
          size={20}
          className={`flex-shrink-0 text-gray-500 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="pb-5 text-gray-600 text-sm leading-relaxed">{answer}</p>
      </div>
    </div>
  )
}