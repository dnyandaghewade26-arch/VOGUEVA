import { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })

    setSubmitted(false)
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      alert('Please fill in all fields.')
      return
    }

    setSubmitted(true)

    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    })
  }

  return (
    <main className="contact-page">

      <section className="page-banner">
        <span className="section-label">
          WE WOULD LOVE TO HEAR FROM YOU
        </span>

        <h1>Contact Us</h1>

        <p>
          Your questions, feedback and style inquiries
          are always welcome.
        </p>
      </section>

      <section className="contact-section">

        <div className="contact-info">

          <span className="section-label">
            GET IN TOUCH
          </span>

          <h2>Let's Connect</h2>

          <p>
            Have a question about our collections
            or product availability? Get in touch
            with VOGUEVA.
          </p>

          <h3>Customer Support</h3>
          <p>Monday - Saturday</p>
          <p>10:00 AM - 7:00 PM</p>

          <h3>Our Location</h3>
          <p>Pune, Maharashtra, India</p>

        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <h2>Send a Message</h2>

          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="subject">Subject</label>
          <input
            id="subject"
            type="text"
            name="subject"
            placeholder="Enter subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            placeholder="Write your message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit" className="submit-btn">
            Send Message
          </button>

          {submitted && (
            <p className="success-message">
              Thank you! Your form was submitted
              successfully (Demo).
            </p>
          )}

        </form>

      </section>

    </main>
  )
}

export default Contact