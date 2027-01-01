import { GraduationCap } from 'lucide-react';
import { EDUCATION, ENGINEERING_PRINCIPLES } from '../data/resume';
import { useInView } from '../hooks/useInView';

export function EducationSection() {
  const { ref, isVisible } = useInView<HTMLElement>();

  return (
    <section
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-eyebrow">HOW I WORK & EDUCATION</span>
            <h2 className="section-title">Engineering principles & background</h2>
          </div>
        </div>

        <div className="principles-grid">
          {ENGINEERING_PRINCIPLES.map((principle, idx) => (
            <div key={principle.title} className="principle-card">
              <span className="principle-index">0{idx + 1}</span>
              <h3 className="principle-title">{principle.title}</h3>
              <p className="principle-desc">{principle.description}</p>
              <span className="mono-muted">{principle.evidence}</span>
            </div>
          ))}
        </div>

        <div className="edu-card">
          <div className="edu-icon" aria-hidden="true">
            <GraduationCap size={24} />
          </div>
          <div className="edu-content">
            <div className="edu-eyebrow">EDUCATION</div>
            <h3 className="edu-school">{EDUCATION.institution}</h3>
            <p className="edu-degree">{EDUCATION.degree}</p>
          </div>
          <div className="edu-meta">
            <span className="mono-badge">{EDUCATION.period}</span>
            <span className="edu-loc">{EDUCATION.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
