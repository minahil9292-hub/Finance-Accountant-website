import './contact/contact.css'
import './contact/contact-form.css'
import ContactInfo from './contact/ContactInfo'
import ContactForm from './contact/ContactForm'

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-grid">
          <ContactInfo />
          <ContactForm />
        </div>
      </div>
    </section>
  )
}