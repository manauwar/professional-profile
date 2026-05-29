import React, { useState } from 'react';

export default function Projects({ projects }) {
  const [selectedProject, setSelectedProject] = useState(null);

  if (!projects || projects.length === 0) return null;

  // Custom data flows/diagrams for each project
  const projectFlows = {
    "direct-remit": `
[Remittance Client App]
       |
       | 1. Submit Remittance (REST/JSON)
       v
[API Gateway] --(2. MTLS + JWS Signature Validation)--> [Routing Service]
                                                             |
                                                             | 3. Publish Payment (Kafka)
                                                             v
                                                      [Kafka Broker]
                                                             |
                                                             | 4. Consume Payment Event
                                                             v
                                                      [Clearing Service]
                                                             |
                                                             | 5. Process Settlement (ISO 20022)
                                                             v
                                                     [Correspondent Bank]
`,
    "npss-uae": `
[UAE Central Bank Gateway]
       ^
       | 1. Real-time Clearing / Request to Pay (mTLS)
       v
[Emirates NBD API Gateway]
       |
       | 2. Decrypt & Verify XML Digital Signature
       v
[NPSS Microservice]
       |
       | 3. Account Lookup & Balance Lock (REST API)
       v
[Core Banking System]
`,
    "imps-india": `
[Customer UI / Mobile App]
       |
       | 1. Transfer Request (Async API)
       v
[Payments Orchestrator] --(2. Publish Transaction)--> [Kafka Cluster]
                                                              |
                                                              | 3. Consume & Route
                                                              v
                                                      [NPCI Connector]
                                                              |
                                                              | 4. Clear Transfer (ISO 8583 / JSON)
                                                              v
                                                       [NPCI India Grid]
`,
    "ipn-egypt": `
[Egypt IPN Hub]
       ^
       | 1. Account / Beneficiary Validation (mTLS)
       v
[IPN Integration Engine]
       |
       | 2. Payload Decryption (PGP / AES)
       v
[Beneficiary Validation Service]
       |
       v
[Core Banking Hub (Nostro/Ledger Check)]
`,
    "confirm-payee": `
[Initiating Bank]
       |
       | 1. Payee Verification Request (Name, Account)
       v
[Confirm Payee Gateway] --(2. Validate JWS Signature & mTLS)--> [Decryption Engine]
                                                                     |
                                                                     | 3. PGP Payload Decryption
                                                                     v
                                                             [Beneficiary Core]
`,
    "banl-validation": `
[NPCI / Payments Hub]
       ^
       | 1. SOAP XML Payload with Digital Signature
       v
[BANL SOAP Receiver]
       |
       | 2. Validate XML Digital Signature (WSS-Security)
       v
[Name Matching Engine] (Fuzzy Logic Comparison)
       |
       v
[Account Status Verification]
`,
    "liquidity-mgmt": `
[UAE Central Bank Nostro Service]
       ^
       | 1. Nostro Account Balance Query (Secure VPN)
       v
[Emirates NBD Treasury Hub]
       |
       | 2. Real-time Position Monitoring (REST APIs)
       v
[Liquidity Analytics Dashboard]
`
  };

  const getFlowDiagram = (id) => {
    return projectFlows[id] || `
[Client Application] --(HTTPS)--> [API Interface] --(Internal API)--> [Backend Services]
`;
  };

  return (
    <section id="projects" className="bg-secondary" style={{ padding: '6rem 0' }}>
      <div className="container">
        <h2 className="section-title">Key Projects & Integrations</h2>
        
        <div className="projects-grid">
          {projects.map((project) => (
            <div 
              className="project-card glass-panel fade-in" 
              key={project.id}
              onClick={() => setSelectedProject(project)}
            >
              <div className="project-card-header">
                <span className="project-client">{project.client}</span>
              </div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              
              <div className="project-tags">
                {project.tech.map((t, idx) => (
                  <span className="project-tag" key={idx}>{t}</span>
                ))}
              </div>
              
              <span className="project-more">
                Learn More 
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close modal">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
            
            <div className="modal-header">
              <span className="project-client" style={{ display: 'inline-block', marginBottom: '0.5rem' }}>{selectedProject.client}</span>
              <h3>{selectedProject.name}</h3>
            </div>
            
            <div className="modal-details">
              <div>
                <h4 className="modal-section-title">Overview</h4>
                <p className="modal-desc">{selectedProject.description}</p>
              </div>

              {selectedProject.details && (
                <div>
                  <h4 className="modal-section-title">Technical Architecture</h4>
                  <p className="modal-desc" style={{ marginBottom: '1rem' }}>{selectedProject.details}</p>
                </div>
              )}

              {selectedProject.security && (
                <div>
                  <h4 className="modal-section-title">Security Protocols</h4>
                  <p className="modal-desc" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <svg width="16" height="16" fill="none" stroke="var(--accent-primary)" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                    {selectedProject.security}
                  </p>
                </div>
              )}

              <div>
                <h4 className="modal-section-title">Data Flow Visualization</h4>
                <pre className="flow-chart">
                  {getFlowDiagram(selectedProject.id)}
                </pre>
              </div>

              <div>
                <h4 className="modal-section-title">Technologies Used</h4>
                <div className="project-tags" style={{ marginTop: '0.5rem' }}>
                  {selectedProject.tech.map((t, idx) => (
                    <span className="project-tag" key={idx} style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
