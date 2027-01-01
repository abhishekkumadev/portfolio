import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  FileCheck2,
  ScrollText,
  Settings2,
} from 'lucide-react';

interface WorkflowStage {
  id: string;
  step: string;
  title: string;
  shortMeta: string;
  detail: string;
  layer: string;
  icon: typeof Settings2;
}

const STAGES: WorkflowStage[] = [
  {
    id: 'configure',
    step: '01',
    title: 'Lender Configuration',
    shortMeta: 'Installer setup & options',
    detail:
      'Responsive configuration interfaces allowing solar installers to set up financing options directly within Solargraf.',
    layer: 'React · TypeScript · Material UI',
    icon: Settings2,
  },
  {
    id: 'apply',
    step: '02',
    title: 'Multi-Step Application',
    shortMeta: 'Loan & lease submission',
    detail:
      'Guided, multi-step homeowner loan and lease application flows embedded directly into the proposal workflow.',
    layer: 'Redux · React Query · TypeScript',
    icon: FileCheck2,
  },
  {
    id: 'track',
    step: '03',
    title: 'Status Tracking',
    shortMeta: 'Real-time updates',
    detail:
      'Real-time status tracking views keeping installers informed at every stage of the financing application.',
    layer: 'React Query · REST APIs',
    icon: Activity,
  },
  {
    id: 'contract',
    step: '04',
    title: 'Contract Management',
    shortMeta: 'Lifecycle & docs',
    detail:
      'End-to-end contract management interfaces built on top of modernized API build tooling and migrated TypeScript code.',
    layer: 'TypeScript · React · Material UI',
    icon: ScrollText,
  },
];

export function ArchitectureDiagram() {
  const [activeId, setActiveId] = useState<string>(STAGES[0].id);
  const active = STAGES.find((stage) => stage.id === activeId) ?? STAGES[0];

  return (
    <div className="arch-diagram" aria-label="Solargraf solar financing workflow">
      <div className="arch-header">
        <div>
          <span className="mono-label">FEATURED PLATFORM · ENPHASE ENERGY</span>
          <div className="arch-title">Solargraf Solar Financing Flow</div>
        </div>
        <div className="arch-scale-badges">
          <span className="mono-badge">1,000+ Installers</span>
          <span className="scope-badge scope-new">3M+ Proposals</span>
        </div>
      </div>

      <div className="arch-workflow" role="tablist" aria-label="Solargraf financing workflow steps">
        {STAGES.map((stage, index) => {
          const Icon = stage.icon;
          const isSelected = stage.id === active.id;
          return (
            <div key={stage.id} className="arch-step-wrap">
              <button
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`arch-node arch-node-btn${isSelected ? ' arch-node-accent' : ''}`}
                onClick={() => setActiveId(stage.id)}
              >
                <div className="arch-node-top">
                  <div className="arch-node-icon">
                    <Icon size={16} aria-hidden="true" />
                  </div>
                  <span className="arch-step-num">{stage.step}</span>
                </div>
                <div className="arch-node-title">{stage.title}</div>
                <div className="arch-node-meta">{stage.shortMeta}</div>
              </button>

              {index < STAGES.length - 1 && (
                <div className="arch-arrow" aria-hidden="true">
                  <ArrowRight size={15} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="arch-lender-detail" role="tabpanel">
        <div className="arch-detail-head">
          <strong>
            {active.step} · {active.title}
          </strong>
          <span className="chip chip-mono">{active.layer}</span>
        </div>
        <p>{active.detail}</p>
      </div>
    </div>
  );
}
