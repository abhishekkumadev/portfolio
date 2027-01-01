import { ArrowUp, Mail } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/resume';
import { GitHubIcon } from './GitHubIcon';
import { LinkedInIcon } from './LinkedInIcon';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="footer-mark" aria-hidden="true">
              {PROFILE.initials}
              <span className="brand-dot" />
            </span>
            <div>
              <div className="footer-name">{PROFILE.name}</div>
              <div className="footer-meta">
                Staff Software Engineer · {PROFILE.location}
              </div>
            </div>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="footer-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer-actions no-print">
            <a
              href={`mailto:${PROFILE.email}`}
              className="icon-btn icon-btn-sm"
              aria-label="Send email"
              title={PROFILE.email}
            >
              <Mail size={15} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="icon-btn icon-btn-sm"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <LinkedInIcon size={15} />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="icon-btn icon-btn-sm"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <GitHubIcon size={15} />
            </a>
            <a
              href="#top"
              className="btn-ghost btn-sm footer-top-btn"
              aria-label="Back to top"
            >
              <span>Top</span>
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="footer-copy">
            © {year} {PROFILE.name}
          </span>

        </div>
      </div>
    </footer>
  );
}
