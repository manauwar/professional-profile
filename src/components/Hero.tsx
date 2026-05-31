// @ts-nocheck
import React from 'react'

export default function Hero({ personalInfo, summary }: any): JSX.Element {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          {personalInfo.subtitle && <p className="hero-subtitle">{personalInfo.subtitle}</p>}
          <h1>{personalInfo.fullName}</h1>
          <div className="profile-title" style={{ marginBottom: '1rem' }}>{personalInfo.title}</div>
          <p className="hero-description">{summary}</p>
        </div>

        <div className="hero-visual">
          <div className="hero-glow-circle" />
          <div className="profile-card glass-panel">
            <div className="profile-avatar">
              <div className="profile-avatar-inner">
                <img src={personalInfo.avatarUrl} alt={personalInfo.fullName} />
              </div>
            </div>
            <div className="profile-name">{personalInfo.fullName}</div>
            <div className="profile-title">{personalInfo.title}</div>

            <div className="profile-contacts">
              <div className="contact-item">
                <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>{personalInfo.location}</span>
              </div>
              {personalInfo.phone && (
                <a href={`tel:${personalInfo.phone}`} className="contact-item contact-link">
                  <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>{personalInfo.phone}</span>
                </a>
              )}
              <a href={`mailto:${personalInfo.email}`} className="contact-item contact-link">
                <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>{personalInfo.email}</span>
              </a>
              {personalInfo.linkedin && (
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="contact-item contact-link">
                  <svg className="contact-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.469v6.766z" />
                  </svg>
                  <span>{personalInfo.linkedin}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
