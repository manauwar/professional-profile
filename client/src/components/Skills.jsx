import React, { useState } from 'react';

export default function Skills({ technicalSkills }) {
  const [activeTab, setActiveTab] = useState('all');

  if (!technicalSkills) return null;

  const tabs = [
    { id: 'all', label: 'All Skills' },
    { id: 'languages', label: 'Languages' },
    { id: 'frameworks', label: 'Frameworks' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'security', label: 'Security & Compliance' },
    { id: 'messaging', label: 'Messaging & Data' },
    { id: 'cloudDevOps', label: 'Cloud & DevOps' }
  ];

  // Helper to map skill name to matching icon representation
  const getSkillIcon = (name) => {
    const n = name.toLowerCase();
    if (n.includes('java')) {
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
        </svg>
      );
    }
    if (n.includes('node') || n.includes('javascript') || n.includes('js')) {
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
        </svg>
      );
    }
    if (n.includes('spring') || n.includes('framework')) {
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L2 22h20L12 2zm0 3.99L19.53 19H4.47L12 5.99zM13 16h-2v2h2v-2zm0-6h-2v4h2v-4z"/>
        </svg>
      );
    }
    if (n.includes('security') || n.includes('mtls') || n.includes('pgp') || n.includes('jws') || n.includes('signature')) {
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
        </svg>
      );
    }
    if (n.includes('kafka') || n.includes('messaging') || n.includes('rabbitmq')) {
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2c-5.52 0-10 4.48-10 10s4.48 10 10 10 10-4.48 10-10-4.48-10-10-10zm1 14h-2v-2h2v2zm0-4h-2V7h2v5z"/>
        </svg>
      );
    }
    if (n.includes('cloud') || n.includes('aws') || n.includes('openshift') || n.includes('docker') || n.includes('devops')) {
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.79-4-4 0-2.05 1.53-3.76 3.56-3.97l1.07-.11.5-.95C8.08 7.14 9.94 6 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5 1.53.11c1.56.1 2.78 1.41 2.78 2.96 0 1.65-1.35 3-3 3z"/>
        </svg>
      );
    }
    // Default Icon
    return (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.3C.5 6.7.9 9.8 2.9 11.8c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.6z"/>
      </svg>
    );
  };

  const getFilteredSkills = () => {
    if (activeTab === 'all') {
      // Flatten all skills
      return Array.from(new Set(Object.values(technicalSkills).flat()));
    }
    
    if (activeTab === 'security') {
      return technicalSkills.security;
    }
    if (activeTab === 'languages') {
      return technicalSkills.languages;
    }
    if (activeTab === 'frameworks') {
      return technicalSkills.frameworks;
    }
    if (activeTab === 'architecture') {
      return technicalSkills.architecture;
    }
    if (activeTab === 'messaging') {
      return [...(technicalSkills.messaging || []), ...((technicalSkills.databases) || [])];
    }
    if (activeTab === 'cloudDevOps') {
      return technicalSkills.cloudDevOps;
    }
    
    return [];
  };

  const filteredSkills = getFilteredSkills();

  return (
    <section id="skills" className="container">
      <h2 className="section-title">Technical Expertise</h2>
      
      <div className="skills-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`skills-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      
      <div className="skills-grid">
        {filteredSkills.map((skill, index) => (
          <div className="skill-card glass-panel fade-in" key={index} style={{ animationDelay: `${index * 0.03}s` }}>
            {getSkillIcon(skill)}
            <span className="skill-name">{skill}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
