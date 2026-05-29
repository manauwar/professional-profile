import React from 'react';

export default function Hero({ personalInfo, summary }) {
  if (!personalInfo) return null;

  return (
    <section id="home" className="hero container">
      <div className="hero-grid">
        <div className="hero-content fade-in">
          <p className="hero-subtitle">Welcome to my profile</p>
          <h1>{personalInfo.fullName}</h1>
          <p className="timeline-role" style={{ fontSize: '1.25rem', marginTop: '0.5rem' }}>
            {personalInfo.title}
          </p>
          <p className="hero-description">{summary}</p>
          
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              Get In Touch
            </a>
            <a href="#resume" className="btn btn-secondary">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
              View Resume
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-glow-circle"></div>
          <div className="profile-card glass-panel fade-in">
            <div className="profile-avatar">
              <img 
                src={personalInfo.avatarUrl || "/pic.jpg"} 
                alt={personalInfo.fullName} 
                style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', display: 'block' }} 
              />
            </div>
            <h2 className="profile-name">{personalInfo.fullName}</h2>
            <p className="profile-title">Lead Software Engineer</p>
            
            <div className="profile-meta">
              <div className="profile-meta-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <span>{personalInfo.location}</span>
              </div>
              <div className="profile-meta-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                <span>{personalInfo.phone}</span>
              </div>
              <div className="profile-meta-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                <span>{personalInfo.email}</span>
              </div>
              <div className="profile-meta-item">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
                  linkedin.com/in/manauwar
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
