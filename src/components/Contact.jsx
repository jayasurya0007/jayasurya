import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import '../css/Contact.css';

if (import.meta.env.VITE_EMAIL_PUBLIC_KEY) {
  emailjs.init(import.meta.env.VITE_EMAIL_PUBLIC_KEY);
}

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/jayasurya0007' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/jayasurya-rajaraman-2674a9253/' },
  { label: 'X', href: 'https://x.com/jayasurya_0007' },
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
    setFormData((prev) => ({ ...prev, [name]: value }));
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
          setFormData({ name: '', email: '', subject: '', message: '' });
          setTimeout(() => setStatus('idle'), 5000);
        },
        () => {
          setStatus('error');
          setTimeout(() => setStatus('idle'), 5000);
        }
      );
  };

  return (
    <div className="dark-band contact-band">
      <div className="container">
        <div className="band-head-dark">
          <h2 className="band-title">Get In Touch</h2>
          <span className="band-note">05 / CONTACT</span>
        </div>

        <div className="contact-grid">
          <div className="info-card">
            <p>
              <span>Location</span>
              Chennai, Tamilnadu
            </p>
            <p>
              <span>Email</span>
              jayasuryar849@gmail.com
            </p>
            <p>
              <span>Phone</span>
              +91 93617 57397
            </p>
            <p className="follow-label">
              <span>Follow Me</span>
            </p>
            <div className="socials">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <form className="form-box" ref={form} onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              className="field"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              className="field"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="subject"
              className="field"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              className="field"
              placeholder="Message"
              value={formData.message}
              onChange={handleChange}
              required
            />
            <button type="submit" className="submit-btn" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
            {status === 'success' && (
              <div className="sent-msg" role="status">
                Your message has been sent successfully!
              </div>
            )}
            {status === 'error' && (
              <div className="sent-msg error" role="alert">
                Failed to send message. Please check EmailJS configuration or reach out via email.
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
