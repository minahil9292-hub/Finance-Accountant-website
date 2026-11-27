export const services = [
  {
    icon: 'BookOpen',
    title: 'Accounting & Bookkeeping',
    description: 'Accurate bookkeeping and financial record management tailored to your business needs, ensuring compliance and clarity.',
  },
  {
    icon: 'FileText',
    title: 'Tax Consulting',
    description: 'Expert tax planning and preparation services to minimize your liability and ensure full regulatory compliance.',
  },
  {
    icon: 'TrendingUp',
    title: 'Financial Planning',
    description: 'Strategic financial planning to help you achieve long-term business objectives and sustainable growth.',
  },
  {
    icon: 'Briefcase',
    title: 'Business Consulting',
    description: 'Advisory services to optimize operations, improve profitability, and guide strategic business decisions.',
  },
  {
    icon: 'BarChart3',
    title: 'Financial Reporting',
    description: 'Comprehensive financial reporting and analysis that provides clear insights into your company performance.',
  },
  {
    icon: 'Users',
    title: 'Business Advisory',
    description: 'Dedicated advisory support for expansion, restructuring, and navigating complex business challenges.',
  },
]

export const packages = [
  {
    name: 'Starter',
    price: 'Rs 25,000',
    period: '/month',
    description: 'Perfect for small businesses just getting started.',
    features: [
      'Basic bookkeeping',
      'Monthly financial reports',
      'Tax preparation support',
      'Email support',
    ],
    cta: 'Get Started',
    highlighted: false,
  },
  {
    name: 'Professional',
    price: 'Rs 75,000',
    period: '/month',
    description: 'Ideal for growing businesses with ongoing needs.',
    features: [
      'Full accounting & bookkeeping',
      'Monthly financial reports',
      'Tax planning & filing',
      'Quarterly business reviews',
      'Priority email & phone support',
    ],
    cta: 'Get Started',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For established businesses requiring comprehensive support.',
    features: [
      'Dedicated account manager',
      'Unlimited bookkeeping',
      'Advanced tax strategies',
      'Monthly board reporting',
      '24/7 phone support',
      'Custom financial modeling',
    ],
    cta: 'Contact Us',
    highlighted: false,
  },
]

export const pricingPlans = [
  {
    name: 'Basic',
    price: '$49',
    period: '/month',
    description: 'Essential financial management for individuals.',
    features: [
      'Personal bookkeeping',
      'Annual tax filing',
      'Basic financial review',
      'Email support',
    ],
    cta: 'Choose Plan',
    highlighted: false,
  },
  {
    name: 'Professional',
    price: '$199',
    period: '/month',
    description: 'Complete financial management for small businesses.',
    features: [
      'Full accounting & bookkeeping',
      'Monthly financial reports',
      'Tax planning & filing',
      'Quarterly business reviews',
      'Priority support',
    ],
    cta: 'Choose Plan',
    highlighted: true,
  },
  {
    name: 'Business',
    price: '$499',
    period: '/month',
    description: 'Comprehensive support for established companies.',
    features: [
      'Dedicated account manager',
      'Unlimited bookkeeping',
      'Advanced tax strategies',
      'Monthly board reporting',
      '24/7 phone support',
      'Custom financial modeling',
    ],
    cta: 'Choose Plan',
    highlighted: false,
  },
]

export const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'CEO, Mitchell Enterprises',
    quote: 'Their expertise transformed our financial operations. We finally have clarity and a clear path forward.',
    rating: 5,
    image: '/images/sarah-mitchell.jpg',
  },
  {
    name: 'James Holloway',
    role: 'Founder, Holloway Labs',
    quote: 'Professional, responsive, and deeply knowledgeable. They handle everything so we can focus on growth.',
    rating: 5,
    image: '/images/james-holloway.jpg',
  },
  {
    name: 'Elena Vasquez',
    role: 'CFO, Vasquez Group',
    quote: 'The most reliable financial partner we have worked with. Highly recommended for any business.',
    rating: 5,
    image: '/images/elena-vasquez.jpg',
  },
]

export const faqs = [
  {
    question: 'How do I book a consultation?',
    answer: 'You can book a consultation directly through our website or by calling our office. Our team will reach out within 24 hours to schedule a convenient time.',
  },
  {
    question: 'What accounting services do you provide?',
    answer: 'We offer a full range of services including bookkeeping, tax preparation and planning, financial reporting, payroll, and business advisory tailored to your needs.',
  },
  {
    question: 'How much do your services cost?',
    answer: 'Our pricing is customized based on your business size and service requirements. We offer flexible monthly plans starting from $49. Contact us for a personalized quote.',
  },
  {
    question: 'Do you work with small businesses?',
    answer: 'Yes, we specialize in working with businesses of all sizes, from sole proprietors to established enterprises. We tailor our services to fit your specific needs and budget.',
  },
  {
    question: 'How often will I receive financial reports?',
    answer: 'Reporting frequency depends on your plan. Monthly reports are standard, with quarterly board-level reporting available for growing and established businesses.',
  },
]

import { STATS } from './siteStats'

export const stats = [
  { value: STATS.years, label: 'Years Experience' },
  { value: STATS.clients, label: 'Happy Clients' },
  { value: STATS.satisfaction, label: 'Client Satisfaction' },
  { value: STATS.support, label: 'Support' },
]

export const whyChooseUs = [
  {
    icon: 'Award',
    title: 'Experienced Professionals',
    description: 'Our team brings decades of combined experience in accounting, tax, and business advisory.',
  },
  {
    icon: 'Target',
    title: 'Personalized Strategy',
    description: 'We develop customized financial strategies tailored to your unique business goals and challenges.',
  },
  {
    icon: 'DollarSign',
    title: 'Transparent Pricing',
    description: 'No hidden fees. Clear, upfront pricing with flexible plans designed to fit your budget.',
  },
  {
    icon: 'Headphones',
    title: 'Reliable Support',
    description: 'Dedicated support whenever you need it, ensuring you always have a trusted partner to rely on.',
  },
]