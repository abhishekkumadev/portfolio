import { useEffect, useRef } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import type { SystemCaseStudy } from '../data/resume';
import { ArchitectureDiagram } from './ArchitectureDiagram';

interface SystemModalProps {
  study: SystemCaseStudy | null;
  onClose: () => void;
}

export function SystemModal({ study, onClose }: SystemModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!study) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-study-title"
      >
        <div className="modal-top">
          <div>
            <div className="modal-meta">
              <span className="mono-badge">{study.company}</span>
              <span className="scope-badge scope-new">
                {study.scaleMetric} · {study.scaleLabel}
              </span>
              <span className="mono-muted">{study.period}</span>
            </div>
            <h3 id="modal-study-title" className="modal-title">
              {study.title}
            </h3>
            <p className="modal-subtitle">{study.subtitle}</p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close case study details"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-summary-grid">
            <div className="modal-block">
              <span className="mono-label">CONTEXT</span>
              <p>{study.overview}</p>
            </div>
            <div className="modal-block">
              <span className="mono-label">ENGINEERING CHALLENGE</span>
              <p>{study.problem}</p>
            </div>
          </div>

          {study.hasWorkflowDiagram && <ArchitectureDiagram />}

          <div className="modal-section">
            <span className="mono-label">KEY DELIVERABLES</span>
            <ul className="check-list">
              {study.deliverables.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} aria-hidden="true" className="check-icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-section">
            <span className="mono-label">TECHNOLOGIES</span>
            <div className="chip-row">
              {study.stack.map((tech) => (
                <span key={tech} className="chip chip-mono">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
