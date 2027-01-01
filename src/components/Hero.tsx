import { useState } from 'react';
import { ArrowRight, Check, Copy, Mail, MapPin } from 'lucide-react';
import portraitImg from '../assets/abhishek-photo.jpg';
import { GitHubIcon } from './GitHubIcon';
import { LinkedInIcon } from './LinkedInIcon';
import { METRICS, PROFILE } from '../data/resume';

export function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="top" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-kicker">
            <span className="status-dot" aria-hidden="true" />
            <span>
              {PROFILE.currentRole} · {PROFILE.currentCompany}
            </span>
            <span className="kicker-sep" aria-hidden="true">·</span>
            <span className="kicker-loc">
              <MapPin size={13} aria-hidden="true" />
              {PROFILE.location}
            </span>
          </div>

          <h1 className="hero-title">
            {PROFILE.name}
            <span className="hero-title-accent">.</span>
          </h1>

          <p className="hero-subtitle">
            Staff / Senior Frontend Engineer building scalable{' '}
            <strong>React</strong>, <strong>TypeScript</strong>, and{' '}
            <strong>Node.js</strong> platforms — from design systems to complex
            B2B/B2C enterprise workflows.
          </p>

          <p className="hero-summary">{PROFILE.summary}</p>

          <div className="hero-actions no-print">
            <a href="#work" className="btn-primary">
              <span>Explore Work</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn-secondary">
              <span>Get in Touch</span>
            </a>
            <button
              type="button"
              className="btn-ghost"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
            >
              {copied ? (
                <>
                  <Check size={15} aria-hidden="true" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={15} aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          <div className="hero-links">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-meta-link"
            >
              <LinkedInIcon size={15} />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-meta-link"
            >
              <GitHubIcon size={15} />
              <span>GitHub</span>
            </a>
            <a href={`mailto:${PROFILE.email}`} className="inline-meta-link">
              <Mail size={15} aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
          </div>
        </div>

        <aside className="hero-panel" aria-label="Portrait and career highlights">
          <div className="hero-portrait-wrap">
            <img
              src={portraitImg}
              alt={`${PROFILE.name} — Frontend Engineer`}
              className="hero-portrait"
              width={480}
              height={360}
              loading="eager"
              decoding="async"
            />
          </div>

          <div className="panel-header">
            <span className="mono-label">ENGINEERING SNAPSHOT</span>
            <span className="mono-badge">2017 – 2026</span>
          </div>

          <div className="metrics-grid">
            {METRICS.map((metric) => (
              <div key={metric.label} className="metric-card">
                <div className="metric-value">{metric.value}</div>
                <div className="metric-label">{metric.label}</div>
                <div className="metric-detail">{metric.detail}</div>
              </div>
            ))}
          </div>

          <div className="panel-stack">
            <span className="mono-label">CORE STACK</span>
            <div className="chip-row">
              {['React.js', 'TypeScript', 'React Native', 'Node.js', 'Redux', 'React Query', 'Express.js', 'Vite'].map(
                (item) => (
                  <span key={item} className="chip chip-mono">
                    {item}
                  </span>
                )
              )}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
