import { type FormEvent, useState } from 'react';
import {
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { GitHubIcon } from './GitHubIcon';
import { LinkedInIcon } from './LinkedInIcon';
import { PROFILE } from '../data/resume';
import { useInView } from '../hooks/useInView';

export function ContactSection() {
  const { ref, isVisible } = useInView<HTMLElement>();
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const copyValue = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback: leave user with clickable link
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please fill in your name, email, and message.');
      setSent(false);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      setSent(false);
      return;
    }

    setError('');
    setSent(true);

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`section section-tinted reveal${isVisible ? ' is-visible' : ''}`}
    >
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <span className="section-eyebrow">GET IN TOUCH</span>
            <h2 className="section-title">Let&apos;s build something reliable.</h2>
            <p className="contact-lead">
              Reach out directly for senior/staff frontend engineering roles, architecture discussions, or technical collaborations.
            </p>

            <div className="contact-cards">
              <div className="contact-item">
                <div className="contact-item-icon" aria-hidden="true">
                  <Mail size={18} />
                </div>
                <div className="contact-item-body">
                  <span className="mono-label">EMAIL</span>
                  <a href={`mailto:${PROFILE.email}`} className="contact-value">
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="icon-btn icon-btn-sm no-print"
                  onClick={() => copyValue(PROFILE.email, 'email')}
                  aria-label="Copy email address"
                >
                  {copiedField === 'email' ? <Check size={15} /> : <Copy size={15} />}
                </button>
              </div>

              <div className="contact-item">
                <div className="contact-item-icon" aria-hidden="true">
                  <Phone size={18} />
                </div>
                <div className="contact-item-body">
                  <span className="mono-label">PHONE</span>
                  <a href={`tel:${PROFILE.phone}`} className="contact-value">
                    {PROFILE.phone}
                  </a>
                </div>
                <button
                  type="button"
                  className="icon-btn icon-btn-sm no-print"
                  onClick={() => copyValue(PROFILE.phone, 'phone')}
                  aria-label="Copy phone number"
                >
                  {copiedField === 'phone' ? <Check size={15} /> : <Copy size={15} />}
                </button>
              </div>

              <div className="contact-item">
                <div className="contact-item-icon" aria-hidden="true">
                  <LinkedInIcon size={18} />
                </div>
                <div className="contact-item-body">
                  <span className="mono-label">LINKEDIN</span>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-value"
                  >
                    {PROFILE.linkedinLabel}
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-item-icon" aria-hidden="true">
                  <GitHubIcon size={18} />
                </div>
                <div className="contact-item-body">
                  <span className="mono-label">GITHUB</span>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-value"
                  >
                    {PROFILE.githubLabel}
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-item-icon" aria-hidden="true">
                  <MapPin size={18} />
                </div>
                <div className="contact-item-body">
                  <span className="mono-label">LOCATION</span>
                  <span className="contact-value">{PROFILE.location}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-card no-print">
            <h3 className="form-title">Send a quick note</h3>
            <p className="form-subtitle">
              Opens your default email client pre-addressed to Abhishek.
            </p>

            <form onSubmit={handleSubmit} noValidate className="contact-form">
              <div className="field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Tell me about the role or project..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}

              {sent && (
                <p className="form-success" role="status">
                  Opening your email client with the draft message.
                </p>
              )}

              <button type="submit" className="btn-primary form-submit">
                <Send size={15} aria-hidden="true" />
                <span>Compose Email</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
