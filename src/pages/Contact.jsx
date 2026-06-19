import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className="page">
      <p className="eyebrow"> contact</p>
      <h1 className="page__title">Get in touch</h1>
      <p className="page__sub">
        Have a question or want to collaborate? Send a message below.
      </p>

      <div className="contact-layout">
        <form className="contact-form" onSubmit={handleSubmit}>
          <label className="field">
            <span>Name</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              required
            />
          </label>

          <label className="field">
            <span>Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </label>

          <label className="field">
            <span>Message</span>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message..."
              rows={5}
              required
            />
          </label>

          <button type="submit" className="btn btn--primary">
            Send Message
          </button>

          {sent && <p className="form-success">Thanks! Your message has been noted.</p>}
        </form>

        <div className="contact-info">
          <div className="contact-info__item">
            <span className="contact-info__label">Email</span>
            <span className="contact-info__value">your.email@example.com</span>
          </div>
          <div className="contact-info__item">
            <span className="contact-info__label">Phone</span>
            <span className="contact-info__value">+91 00000 00000</span>
          </div>
        </div>
      </div>
    </section>
  )
}
