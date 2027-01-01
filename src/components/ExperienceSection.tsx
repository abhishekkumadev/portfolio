import { useState } from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES, type ExperienceDomain } from '../data/resume';
import { useInView } from '../hooks/useInView';

const DOMAIN_FILTERS: { id: ExperienceDomain; label: string }[] = [
  { id: 'all', label: 'All Roles' },
  { id: 'solar', label: 'Solar Financing' },
  { id: 'automotive', label: 'Automotive' },
  { id: 'logistics', label: 'Logistics' },
  { id: 'trading', label: 'Trading & Telemetry' },
  { id: 'enterprise', label: 'Enterprise' },
];

export function ExperienceSection() {
  const { ref, isVisible } = useInView<HTMLElement>();
  const [domain, setDomain] = useState<ExperienceDomain>('all');

  const filtered =
    domain === 'all'
      ? EXPERIENCES
      : EXPERIENCES.filter((exp) => exp.domain === domain);

  const getCount = (id: ExperienceDomain) =>
    id === 'all'
      ? EXPERIENCES.length
      : EXPERIENCES.filter((exp) => exp.domain === id).length;

  return (
    <section
      id="experience"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-eyebrow">CAREER TIMELINE</span>
            <h2 className="section-title">Professional experience</h2>
          </div>
          <p className="section-lead">
            Nine years progressing from enterprise web apps and microservices to Staff Software Engineer owning Solargraf financing workflows.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter experience by domain">
          {DOMAIN_FILTERS.map((item) => {
            const count = getCount(item.id);
            const isActive = domain === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`filter-pill${isActive ? ' is-active' : ''}`}
                aria-pressed={isActive}
                onClick={() => setDomain(item.id)}
              >
                <span>{item.label}</span>
                <span className="filter-count" aria-hidden="true">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <ol className="timeline">
          {filtered.map((exp) => (
            <li key={exp.id} className="timeline-item">
              <div className="timeline-rail" aria-hidden="true">
                <span className={`timeline-dot${exp.featured ? ' is-featured' : ''}`} />
                <span className="timeline-line" />
              </div>

              <article className="exp-card">
                <div className="exp-top">
                  <div>
                    <div className="exp-company-row">
                      <h3 className="exp-company">{exp.company}</h3>
                      <span className="mono-badge">{exp.domainLabel}</span>
                    </div>
                    <div className="exp-role">
                      <Briefcase size={14} aria-hidden="true" />
                      <span>{exp.role}</span>
                    </div>
                  </div>

                  <div className="exp-meta">
                    <span className="exp-meta-item">
                      <Calendar size={13} aria-hidden="true" />
                      {exp.period}
                    </span>
                    <span className="exp-meta-item">
                      <MapPin size={13} aria-hidden="true" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="exp-summary">{exp.summary}</p>

                <ul className="exp-list">
                  {exp.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                {exp.stack.length > 0 && (
                  <div className="chip-row exp-stack">
                    {exp.stack.map((tech) => (
                      <span key={tech} className="chip chip-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
