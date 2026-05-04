import { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="contact">
      <div className="contact__container">
        <div className="contact__header">
          <p className="contact__eyebrow">Get in Touch</p>
          <h2 className="contact__title">Contact Us</h2>
          <p className="contact__subtitle">We'd love to hear from you. Reach out for inquiries, orders, or collaborations.</p>
        </div>

        <div className="contact__grid">
          <div className="contact__info">
            <div className="contact__info-item">
              <span className="contact__info-label">Email</span>
              <a href="mailto:hello@lfperfumes.com">hello@lfperfumes.com</a>
            </div>
            <div className="contact__info-item">
              <span className="contact__info-label">Phone</span>
              <a href="tel:+1234567890">+1 (234) 567-890</a>
            </div>
            <div className="contact__info-item">
              <span className="contact__info-label">Location</span>
              <p>123 Luxury Avenue<br />New York, NY 10001</p>
            </div>
            <div className="contact__map">
              <iframe
                title="Store location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.184133394682!2d-73.987844684286!3d40.7484409793259!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1640000000000!5m2!1sen!2sus"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <form className="contact__form" onSubmit={handleSubmit}>
            {submitted && (
              <div className="contact__success">
                Thank you! Your message has been sent. We'll be in touch soon.
              </div>
            )}
            <div className="contact__field">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
              />
            </div>
            <div className="contact__field">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your@email.com"
              />
            </div>
            <div className="contact__field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                placeholder="Your message..."
              />
            </div>
            <button type="submit" className="contact__submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}
