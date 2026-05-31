// @ts-nocheck
import React, { useState } from 'react'

export default function ResumeViewer({ personalInfo, competencies, achievements, education }: any): JSX.Element {
  const [showResume, setShowResume] = useState(false)
  const resumeUrl = personalInfo?.resumeUrl || '/RESUME.pdf'

  return (
    <section id="resume" className="container">
      <h2 className="section-title">Resume</h2>
      
      <div className="resume-content">
        <div className="resume-header glass-panel">
          <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{personalInfo.fullName}</h3>
          <p style={{ color: 'var(--accent-primary)', fontWeight: '600' }}>{personalInfo.title}</p>
          <div className="resume-actions">
            <a href={resumeUrl} download className="btn btn-primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18" aria-hidden="true">
                <path d="M12 3v12m0 0l-4-4m4 4l4-4" />
                <path d="M4 19h16" />
              </svg>
              Download Resume
            </a>
            <button type="button" className="btn btn-secondary" onClick={() => setShowResume((prev) => !prev)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18" aria-hidden="true">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              {showResume ? 'Hide Resume' : 'View Resume'}
            </button>
          </div>
        </div>

        {showResume && (
          <div className="resume-preview glass-panel">
            <iframe
              src={resumeUrl}
              title="Resume Preview"
              width="100%"
              height="560"
              style={{ border: 'none', borderRadius: '1rem' }}
            />
          </div>
        )}

        <div className="resume-grid">
          <div className="resume-card glass-panel">
            <h4 className="resume-card-title">Core Competencies</h4>
            <ul className="resume-list">
              {competencies.map((c: string, i: number) => <li key={i}>{c}</li>)}
            </ul>
          </div>

          <div className="resume-card glass-panel">
            <h4 className="resume-card-title">Achievements</h4>
            <ul className="resume-list">
              {achievements.map((a: string, i: number) => <li key={i}>{a}</li>)}
            </ul>
          </div>

          <div className="resume-card glass-panel" style={{ gridColumn: 'span 2' }}>
            <h4 className="resume-card-title">Education</h4>
            <ul className="resume-list">
              {education.map((e: any) => <li key={e.degree}>{e.degree} — {e.institution} ({e.year})</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
