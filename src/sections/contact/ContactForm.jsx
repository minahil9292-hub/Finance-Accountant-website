import { useState } from 'react'

export default function ContactForm() {
  const [v, setV] = useState({ name: '', email: '', phone: '', company: '', service: '', method: 'Phone', message: '', consent: false, website: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const set = (k) => (e) => setV({ ...v, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })
  const validate = () => {
    const e = {}
    if (!v.name) e.name = 'Required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Valid email required'
    if (!v.phone || v.phone.replace(/\D/g, '').length < 10) e.phone = 'At least 10 digits'
    if (!v.message) e.message = 'Required'
    if (!v.consent) e.consent = 'Required'
    return e
  }
  const submit = async (e) => {
    e.preventDefault()
    const e2 = validate(); setErrors(e2)
    if (Object.keys(e2).length) return
    if (v.website) { setStatus('success'); return }
    setStatus('sending')
    try {
      const r = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(v) })
      setStatus(r.ok ? 'success' : 'error')
    } catch { setStatus('error') }
  }
  if (status === 'success') return <div className="contact-card text-center"><p className="text-green-600 font-bold">✓ Thank you! We will contact you within 24 hours.</p><button onClick={() => { setStatus('idle'); setV({ ...v, name: '', email: '', phone: '', company: '', service: '', method: 'Phone', message: '', consent: false, website: '' }) }} className="text-navy underline mt-3">Send another message</button></div>
  return (
    <form className="contact-card" onSubmit={submit}>
      <div className="form-row"><label>Full Name *<input value={v.name} onChange={set('name')} />{errors.name && <span className="err">{errors.name}</span>}</label><label>Email *<input type="email" value={v.email} onChange={set('email')} />{errors.email && <span className="err">{errors.email}</span>}</label></div>
      <div className="form-row"><label>Phone / WhatsApp *<input value={v.phone} onChange={set('phone')} />{errors.phone && <span className="err">{errors.phone}</span>}</label><label>Company Name<input value={v.company} onChange={set('company')} /></label></div>
      <label>Service Needed<select value={v.service} onChange={set('service')}><option value="">Select</option><option>Accounting & Bookkeeping</option><option>Tax Consulting</option><option>Financial Planning</option><option>Business Advisory</option><option>Other</option></select></label>
      <fieldset><legend>Preferred Contact Method</legend>{['Phone', 'WhatsApp', 'Email'].map((m) => <label key={m}><input type="radio" name="method" value={m} checked={v.method === m} onChange={set('method')} /> {m}</label>)}</fieldset>
      <label>Message *<textarea rows={5} value={v.message} onChange={set('message')} />{errors.message && <span className="err">{errors.message}</span>}</label>
      <label className="consent"><input type="checkbox" checked={v.consent} onChange={set('consent')} /> I agree to be contacted about my enquiry.{errors.consent && <span className="err">{errors.consent}</span>}</label>
      <input className="hp" name="website" value={v.website} onChange={set('website')} />
      {status === 'error' && <p className="err">Something went wrong. Please try again or message us on <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>.</p>}
      <button type="submit" disabled={status === 'sending'} className="submit-btn">{status === 'sending' ? 'Sending...' : 'Send Message →'}</button>
    </form>
  )
}