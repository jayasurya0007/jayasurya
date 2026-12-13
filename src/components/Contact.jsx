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
  const [copiedField, setCopiedField] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopy = (field, value) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(''), 1800);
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
          window.setTimeout(() => setStatus('idle'), 5000);
        },
        () => {
          setStatus('error');
          window.setTimeout(() => setStatus('idle'), 5000);
        }
      );
  };

  return (
    <div className="sec contact-sec">
      <div className="wrap">
        <div className="sec-head" data-reveal="">
          <h2 className="sec-title glitch-text" data-glitch="Get In Touch">
            Get In Touch
          </h2>
          <span className="sec-cmd">$ ./send-message.sh</span>
        </div>

        <div className="contact-grid">
          <div className="contact-panel" data-reveal="" data-delay="1">
            <div className="contact-row">
              <span>Location</span>
              <div>Chennai, Tamilnadu</div>
            </div>

            <div className="contact-row">
              <span>Email</span>
              <div className="copy-line">
                <span>jayasuryar849@gmail.com</span>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopy('email', 'jayasuryar849@gmail.com')}
                >
                  {copiedField === 'email' ? '[COPIED]' : '[COPY]'}
                </button>
              </div>
            </div>

            <div className="contact-row">
              <span>Phone</span>
              <div className="copy-line">
                <span>+91 93617 57397</span>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopy('phone', '+91 93617 57397')}
                >
                  {copiedField === 'phone' ? '[COPIED]' : '[COPY]'}
                </button>
              </div>
            </div>

            <div className="contact-row follow-row">
              <span>Follow Me</span>
              <div className="social-links">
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
          </div>

          <form
            className="hack-form"
            ref={form}
            onSubmit={handleSubmit}
            data-reveal=""
            data-delay="2"
          >
            <input
              type="text"
              name="name"
              className="hack-input"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              className="hack-input"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="subject"
              className="hack-input"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              className="hack-input"
              placeholder="Message"
              value={formData.message}
              onChange={handleChange}
              required
            />
            <button type="submit" className="btn-hack submit-hack" disabled={status === 'sending'}>
              {status === 'sending' ? '[ENCRYPTING & SENDING...]' : 'Send Message'}
            </button>
            {status === 'success' && (
              <div className="ack-msg" role="status">
                [200 OK] Your message has been sent successfully!
              </div>
            )}
            {status === 'error' && (
              <div className="ack-msg err" role="alert">
                [ERR] Transmission failed. Check EmailJS configuration or send directly via email.
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
