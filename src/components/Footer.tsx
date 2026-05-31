// @ts-nocheck
import React from 'react'

export default function Footer({ personalInfo }: any): JSX.Element {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-logo">
          {personalInfo.fullName} <span>Portfolio</span>
        </div>

        <ul className="footer-nav">
          <li>
            <a href={`mailto:${personalInfo.email}`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 4h16v16H4z" />
                <polyline points="4,6 12,13 20,6" />
              </svg>
              Email
            </a>
          </li>
          {personalInfo.phone && (
            <li>
              <a href={`tel:${personalInfo.phone}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 2 5.18 2 2 0 0 1 4 3h3a2 2 0 0 1 2 1.72 12.1 12.1 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 10.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.1 12.1 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Phone
              </a>
            </li>
          )}
          {personalInfo.linkedin && (
            <li>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                LinkedIn
              </a>
            </li>
          )}
          {personalInfo.github && (
            <li>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.71-2.78.61-3.37-1.34-3.37-1.34-.45-1.14-1.11-1.45-1.11-1.45-.91-.62.07-.61.07-.61 1.01.07 1.54 1.05 1.54 1.05.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.84c.85.004 1.7.11 2.5.32 1.9-1.3 2.74-1.02 2.74-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.86 0 1.34-.01 2.42-.01 2.75 0 .26.18.57.69.47A10.01 10.01 0 0 0 22 12c0-5.52-4.48-10-10-10z" />
                </svg>
                GitHub
              </a>
            </li>
          )}
          <li>
            <a href={personalInfo.resumeUrl || '/RESUME.pdf'} download>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 3v12m0 0l-4-4m4 4l4-4" />
                <path d="M4 19h16" />
              </svg>
              Resume
            </a>
          </li>
        </ul>

        <p className="footer-copy">
          Lead Software Engineer · Dubai, UAE
        </p>
        <p className="footer-copy">
          © {new Date().getFullYear()} {personalInfo.fullName}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
