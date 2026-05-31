// @ts-nocheck
import React from 'react'

export default function Experience({ experience }: any): JSX.Element {
  return (
    <section id="experience" className="container">
      <h2 className="section-title">Experience</h2>
      <div className="timeline">
        {experience.map((role: any, idx: number) => (
          <div key={role.company + idx} className="timeline-item glass-panel">
            <div className="timeline-dot" />
            <div className="timeline-header">
              <div>
                <div className="company-name">{role.company}</div>
                <div className="timeline-role">{role.role}</div>
              </div>
              <div className="timeline-period">{role.period}</div>
            </div>

            <div className="timeline-body">
              <p style={{ color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>{role.location}</p>
              <ul className="timeline-highlights">
                {role.highlights.map((h: string, i: number) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
