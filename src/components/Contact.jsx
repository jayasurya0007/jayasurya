import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import '../css/Contact.css';

if (import.meta.env.VITE_EMAIL_PUBLIC_KEY) {
  emailjs.init(import.meta.env.VITE_EMAIL_PUBLIC_KEY);
}

const SOCIAL_LINKS = [
  {
    label: 'GH',
    name: 'GitHub',
    href: 'https://github.com/jayasurya0007',
  },
  {
    label: 'IN',
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/jayasurya-rajaraman-2674a9253/',
  },
  {
    label: 'X',
    name: 'Twitter / X',
    href: 'https://x.com/jayasurya_0007',
  },
];

const Contact = () => {
  const form = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAIL_SERVICE_ID,
        import.meta.env.VITE_EMAIL_TEMPLATE_ID,
        form.current
      )
      .then(
        () => {
          setStatus('success');
          setFormData({
            name: '',
            email: '',
            subject: '',
            message: '',
          });
          setTimeout(() => setStatus('idle'), 5000);
        },
        () => {
          setStatus('error');
          setTimeout(() => setStatus('idle'), 5000);
        }
      );
  };

  return (
    <div className="dark-section contact-section">
      <div className="container">
        <div className="section-header-dark">
          <h2 className="section-title-lg">GET IN TOUCH</h2>
          <span className="section-code">SEC. 06 // DIRECT TRANSMISSION</span>
        </div>

        <div className="contact-grid">
          <div className="contact-info-box">
            <div className="info-item">
              <span className="info-label">LOCATION</span>
              <div className="info-value">Chennai, Tamilnadu</div>
            </div>

            <div className="info-item">
              <span className="info-label">EMAIL</span>
              <div className="info-value">jayasuryar849@gmail.com</div>
            </div>

            <div className="info-item">
              <span className="info-label">PHONE</span>
              <div className="info-value">+91 93617 57397</div>
            </div>

            <div className="social-block">
              <span className="info-label">FOLLOW ME</span>
              <div className="social-row">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn"
                    aria-label={item.name}
                    title={item.name}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="contact-form-container">
            {status === 'success' && (
              <div className="form-status-message success" role="status">
                ✓ Your message has been sent successfully!
              </div>
            )}

            {status === 'error' && (
              <div className="form-status-message error" role="alert">
                ! Transmission failed. Please check EmailJS configuration or reach out via email.
              </div>
            )}

            <form className="contact-form" ref={form} onSubmit={handleSubmit}>
              <input
                type="text"
                id="name"
                name="name"
                className="form-input"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                id="email"
                name="email"
                className="form-input"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                id="subject"
                name="subject"
                className="form-input"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />

              <textarea
                id="message"
                name="message"
                rows="5"
                className="form-input form-textarea"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
                required
              />

              <button
                type="submit"
                className="btn-primary submit-btn"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'SENDING...' : 'SEND MESSAGE ↗'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
