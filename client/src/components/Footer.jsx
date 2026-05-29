import React from 'react';

export default function Footer({ personalInfo }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-logo">
          <span>M</span>Manauwar
        </div>
        <p style={{ marginBottom: '1.5rem', fontSize: '0.95rem' }}>
          {personalInfo?.title || 'Lead Software Engineer'} — Specialist in Banking & Payment Architectures.
        </p>
        <ul className="footer-nav">
          <li><a href="#home">Home</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#resume">Resume</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <p>&copy; {currentYear} Mohammad Manauwar Alam. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
