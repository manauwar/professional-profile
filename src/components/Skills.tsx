// @ts-nocheck
import React from 'react'

const formatSectionName = (key: string) => {
  const formatted = key
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1 $2')
    .replace(/^./, (char) => char.toUpperCase())
  return formatted.replace(/\bAi\b/g, 'AI')
}

export default function Skills({ technicalSkills }: any): JSX.Element {
  return (
    <section id="skills" className="container">
      <h2 className="section-title">Skills</h2>
      <div className="skills-grid">
        {Object.entries(technicalSkills).map(([key, items]: any) => (
          <div key={key} className="skill-card glass-panel">
            <h4 className="skill-name">{formatSectionName(key)}</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{Array.isArray(items) ? items.join(', ') : String(items)}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
