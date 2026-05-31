// @ts-nocheck
import React from 'react'

export default function Projects({ projects }: any): JSX.Element {
  return (
    <section id="projects" className="container">
      <h2 className="section-title">Projects</h2>
      <div className="projects-grid">
        {projects.map((p: any) => (
          <article key={p.id} className="project-card glass-panel">
            <h3>{p.name}</h3>
            <div className="project-client">{p.client}</div>

            <p style={{ marginBottom: '0.75rem', marginTop: '0.75rem', color: 'var(--text-secondary)' }}>{p.description}</p>

            <div className="project-tags">
              {p.tech.map((t: string) => (
                <span key={t} className="project-tag">{t}</span>
              ))}
            </div>

            <div style={{ marginTop: 'auto' }}>
              <a className="project-more" href="#">Learn more →</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
