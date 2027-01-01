import { useState } from 'react';
import { Code2, Server, Wrench } from 'lucide-react';
import { SKILL_GROUPS, type SkillGroup } from '../data/resume';
import { useInView } from '../hooks/useInView';

const ICON_MAP: Record<SkillGroup['id'], typeof Code2> = {
  'frontend-mobile': Code2,
  'backend-arch': Server,
  'tooling-testing': Wrench,
};

export function SkillsSection() {
  const { ref, isVisible } = useInView<HTMLElement>();
  const [selectedId, setSelectedId] = useState<string>('all');

  const visibleGroups =
    selectedId === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === selectedId);

  return (
    <section
      id="skills"
      ref={ref}
      className={`section section-tinted reveal${isVisible ? ' is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-eyebrow">TECHNICAL TOOLKIT</span>
            <h2 className="section-title">Skills & engineering stack</h2>
          </div>
          <p className="section-lead">
            Across web & mobile frontend, full-stack backend architecture, and modern tooling, testing & performance auditing.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter skills by category">
          <button
            type="button"
            className={`filter-pill${selectedId === 'all' ? ' is-active' : ''}`}
            aria-pressed={selectedId === 'all'}
            onClick={() => setSelectedId('all')}
          >
            All Categories
          </button>
          {SKILL_GROUPS.map((group) => (
            <button
              key={group.id}
              type="button"
              className={`filter-pill${selectedId === group.id ? ' is-active' : ''}`}
              aria-pressed={selectedId === group.id}
              onClick={() => setSelectedId(group.id)}
            >
              {group.category}
            </button>
          ))}
        </div>

        <div className={`skills-grid skills-grid-3${selectedId !== 'all' ? ' is-single' : ''}`}>
          {visibleGroups.map((group) => {
            const Icon = ICON_MAP[group.id];
            return (
              <div key={group.id} className="skill-card">
                <div className="skill-card-head">
                  <div className="skill-icon" aria-hidden="true">
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="skill-title">{group.category}</h3>
                    <p className="skill-desc">{group.description}</p>
                  </div>
                </div>
                <div className="chip-row">
                  {group.items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
