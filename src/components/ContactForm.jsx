import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Phone, Send, CheckCircle, AlertCircle, Info } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, sending, success, error
  const [errorMessage, setErrorMessage] = useState('');

  // Web3Forms API key setup
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '';
  const isKeyConfigured = accessKey && accessKey !== 'YOUR_ACCESS_KEY_HERE';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMessage('');

    try {
      const dataToSend = new FormData();
      dataToSend.append('name', formData.name);
      dataToSend.append('email', formData.email);
      dataToSend.append('subject', formData.subject || 'Portfolio Inquiry');
      dataToSend.append('message', formData.message);
      
      // Use fallback key if not set, or prompt warning
      dataToSend.append('access_key', isKeyConfigured ? accessKey : 'YOUR_ACCESS_KEY_HERE');

      // Add a redirect or source name for Web3Forms dashboard
      dataToSend.append('from_name', 'Ragunath Portfolio');

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: dataToSend,
      });

      const result = await response.json();

      if (result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
        setErrorMessage(result.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
      setErrorMessage('Failed to send message. Please check your network connection.');
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="glow-spot" style={{ top: '15%', left: '10%', background: 'var(--glow-cyan)' }}></div>
      <div className="glow-spot" style={{ bottom: '15%', right: '10%', background: 'var(--glow-purple)' }}></div>

      <div className="container">
        <h2 className="section-title text-center">
          Get In <span className="gradient-text">Touch</span>
        </h2>
        <p className="subtitle">Feel free to reach out. I would love to connect and chat about opportunities!</p>

        {/* Warning Banner if API key is not configured */}
        {!isKeyConfigured && (
          <div className="dev-banner glass-panel">
            <Info className="dev-banner-icon text-cyan" />
            <div className="dev-banner-text">
              <strong>Web3Forms Setup Required:</strong> To enable email delivery, register your email at{' '}
              <a href="https://web3forms.com" target="_blank" rel="noopener noreferrer">
                web3forms.com
              </a>{' '}
              to get a free access key. Then add it to your <code>.env</code> file: <br />
              <code>VITE_WEB3FORMS_ACCESS_KEY=your_key_here</code>.
            </div>
          </div>
        )}

        <div className="contact-grid">
          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="contact-info-card glass-panel"
          >
            <h3>Contact Information</h3>
            <p className="contact-tagline">
              Whether you have a question about my projects, job openings, or just want to say hi, my inbox is open.
            </p>

            <div className="info-items">
              <div className="info-item">
                <div className="info-icon-wrapper">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="info-label">Email</span>
                  <a href="mailto:kgragunath@gmail.com" className="info-value">
                    kgragunath@gmail.com
                  </a>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon-wrapper">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="info-label">Phone</span>
                  <a href="tel:+918680985079" className="info-value">
                    +91 8680985079
                  </a>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon-wrapper">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="info-label">Location</span>
                  <span className="info-value">Madurai, Tamil Nadu, India</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="contact-form-card glass-panel"
          >
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="form-success-state"
                >
                  <CheckCircle size={64} className="success-icon animate-bounce" />
                  <h3>Message Sent!</h3>
                  <p>Thank you for reaching out. I'll get back to you as soon as possible!</p>
                  <button onClick={() => setStatus('idle')} className="btn btn-primary">
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="contact-form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="form-group-row">
                    <div className="form-group">
                      <label htmlFor="name">Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Project Discussion"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Hello RAGUNATH, I would like to talk about..."
                    ></textarea>
                  </div>

                  {status === 'error' && (
                    <div className="form-error-message">
                      <AlertCircle size={18} />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className={`btn btn-primary btn-submit ${status === 'sending' ? 'loading' : ''}`}
                  >
                    {status === 'sending' ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send size={16} />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
