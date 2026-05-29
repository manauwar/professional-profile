import React, { useState } from 'react';

export default function ResumeViewer({ personalInfo, competencies, achievements, education }) {
  const [copied, setCopied] = useState(false);

  const handleCopyText = () => {
    // Generate text representation of resume
    const email = personalInfo?.email || 'manauwar.alam@outlook.com';
    const phone = personalInfo?.phone || '+971 556085731';
    
    const textContent = `
MOHAMMAD MANAUWAR ALAM
Lead Software Engineer
Email: ${email} | Phone: ${phone}
LinkedIn: linkedin.com/in/manauwar

PROFESSIONAL SUMMARY
Lead Software Engineer with 14+ years of experience designing and delivering enterprise-scale software solutions across Banking, Payments, Telecom, ERP, and eCommerce domains.

CORE COMPETENCIES
${competencies?.map(c => `- ${c}`).join('\n') || ''}

KEY ACHIEVEMENTS
${achievements?.map(a => `- ${a}`).join('\n') || ''}

EDUCATION
${education?.map(e => `- ${e.degree} | ${e.institution} (${e.year})`).join('\n') || ''}
    `.trim();

    navigator.clipboard.writeText(textContent).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section id="resume" className="container resume-section">
      <h2 className="section-title">Resume & Credentials</h2>
      
      <div className="resume-wrapper">
        <div className="resume-preview glass-panel">
          <h3>MOHAMMAD MANAUWAR ALAM</h3>
          <p style={{ color: 'var(--accent-primary)', fontWeight: '600' }}>Lead Software Engineer</p>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Dubai, UAE | Resident Visa</p>
          
          <h4>Professional Summary</h4>
          <p>
            Lead Software Engineer with 14+ years of experience designing and delivering enterprise-scale software 
            solutions across Banking, Payments, Telecom, ERP, and eCommerce domains. Specialized in Java, Spring Boot, 
            Node.js, Kafka, Microservices, Event-Driven Architecture, MongoDB, and cloud-native applications.
          </p>
          
          <h4>Core Competencies</h4>
          <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            {competencies?.map((comp, idx) => (
              <li key={idx} style={{ marginBottom: '0.25rem' }}>{comp}</li>
            ))}
          </ul>

          <h4>Education</h4>
          {education?.map((edu, idx) => (
            <div key={idx} style={{ marginBottom: '0.5rem' }}>
              <p style={{ fontWeight: '600', marginBottom: 0, color: 'var(--text-primary)' }}>{edu.degree}</p>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{edu.institution} | {edu.year}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="resume-actions">
        {/* We hit the Express backend static route to download the PDF */}
        <a 
          href="http://localhost:5001/static/RESUME.pdf" 
          download="Mohammad_Manauwar_Alam_Resume.pdf"
          className="btn btn-primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
          Download PDF Resume
        </a>
        
        <button className="btn btn-secondary" onClick={handleCopyText}>
          {copied ? (
            <>
              <svg width="18" height="18" fill="none" stroke="var(--accent-success)" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>
              Copied!
            </>
          ) : (
            <>
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"/></svg>
              Copy Resume Text
            </>
          )}
        </button>
      </div>
    </section>
  );
}
