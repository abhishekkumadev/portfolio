import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, type SystemCaseStudy } from '../data/resume';
import { useInView } from '../hooks/useInView';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { SystemModal } from './SystemModal';

export function ImpactSection() {
  const { ref, isVisible } = useInView<HTMLElement>();
  const [activeStudy, setActiveStudy] = useState<SystemCaseStudy | null>(null);

  return (
    <section
      id="work"
      ref={ref}
      className={`section section-tinted reveal${isVisible ? ' is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-eyebrow">SELECTED PRODUCTION PLATFORMS</span>
            <h2 className="section-title">Systems shipped at scale</h2>
          </div>
          <p className="section-lead">
            End-to-end web, mobile, and microservice systems owned across my career — select any card for deliverables and context.
          </p>
        </div>

        <div className="featured-arch-wrap">
          <ArchitectureDiagram />
        </div>

        <div className="systems-grid">
          {CASE_STUDIES.map((study, index) => (
            <button
              key={study.id}
              type="button"
              className={`system-card${index === 0 ? ' system-card-featured' : ''}`}
              onClick={() => setActiveStudy(study)}
            >
              <div className="system-card-top">
                <span className="mono-badge">{study.domain}</span>
                <span className="system-card-arrow" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </div>

              <div className="system-card-company">
                {study.company} <span aria-hidden="true">·</span> {study.period}
              </div>

              <h3 className="system-card-title">{study.title}</h3>
              <p className="system-card-desc">{study.overview}</p>

              <div className="system-card-footer">
                <div className="system-metric">
                  <strong>{study.scaleMetric}</strong>
                  <span>{study.scaleLabel}</span>
                </div>
                <span className="system-cta">View details</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <SystemModal study={activeStudy} onClose={() => setActiveStudy(null)} />
    </section>
  );
}
