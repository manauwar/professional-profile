import React from 'react';

export default function Experience({ experience }) {
  if (!experience || experience.length === 0) return null;

  return (
    <section id="experience" className="bg-secondary" style={{ padding: '6rem 0' }}>
      <div className="container">
        <h2 className="section-title">Professional Experience</h2>
        
        <div className="timeline">
          {experience.map((item, idx) => (
            <div className="timeline-item" key={idx}>
              <div className="timeline-dot"></div>
              
              <div className="timeline-header">
                <div>
                  <h3 className="company-name">{item.company}</h3>
                  <p className="timeline-role">{item.role}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className="timeline-period">{item.period}</span>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{item.location}</p>
                </div>
              </div>
              
              <div className="timeline-body glass-panel">
                <ul className="timeline-highlights">
                  {item.highlights.map((highlight, hIdx) => (
                    <li key={hIdx}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
