const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files (specifically the resume PDF)
app.use('/static', express.static(path.join(__dirname)));

// Structured Profile Data matching RESUME.pdf
const profileData = {
  personalInfo: {
    fullName: "Mohammad Manauwar Alam",
    title: "Lead Software Engineer",
    subtitle: "Java | Spring Boot | Node.js | Kafka | Microservices | Event-Driven Architecture | Payments | Cloud | OpenShift",
    location: "Dubai, UAE (Resident Visa)",
    phone: "+971 556085731",
    email: "manauwar.alam@outlook.com",
    linkedin: "https://linkedin.com/in/manauwar",
    github: "https://github.com/manauwar",
    resumeUrl: `http://localhost:${PORT}/static/RESUME.pdf`,
    avatarUrl: `http://localhost:${PORT}/static/pic.jpg`
  },
  professionalSummary: 
    "Lead Software Engineer with 14+ years of experience designing and delivering enterprise-scale software " +
    "solutions across Banking, Payments, Telecom, ERP, and eCommerce domains. Specialized in Java, Spring Boot, " +
    "Node.js, Kafka, Microservices, Event-Driven Architecture, MongoDB, and cloud-native applications. Strong " +
    "expertise in high-volume payment systems, secure API integrations, distributed systems, asynchronous " +
    "processing, and production deployment. Proven track record of leading end-to-end software delivery from " +
    "architecture and development to deployment, production support, and optimization within UAE banking and " +
    "international payment ecosystems.",
  
  coreCompetencies: [
    "Enterprise Application Architecture",
    "Microservices & Event-Driven Systems",
    "Banking & Payment Integrations",
    "Distributed Systems Design",
    "High-Volume Transaction Processing",
    "Cloud-Native Application Development",
    "Production Deployment & Support",
    "API Security & Secure Communication",
    "Technical Leadership & Solution Design",
    "System Integration & Optimization"
  ],
  
  technicalSkills: {
    languages: ["Java", "Node.js", "JavaScript", "SQL", "XML", "JSON"],
    frameworks: ["Spring Boot", "Spring Framework", "Express.js", "React.js", "Struts"],
    architecture: ["Microservices", "Event-Driven Architecture", "Distributed Systems", "Asynchronous APIs", "REST APIs", "SOAP APIs", "API Gateway"],
    security: ["MTLS (Mutual TLS)", "PGP Encryption", "JWS Signature", "XML Digital Signature", "Secure Payload Encryption"],
    messaging: ["Apache Kafka", "RabbitMQ"],
    cloudDevOps: ["AWS", "OpenShift", "Docker", "CI/CD Pipelines", "Linux", "Git"],
    databases: ["MongoDB", "Oracle", "SQL Server"],
    toolsPlatforms: ["Payments Hub", "Claude Code", "Jira", "Confluence", "Postman", "IntelliJ IDEA"]
  },
  
  experience: [
    {
      company: "Servion Global Solutions (Client: Emirates NBD, Dubai)",
      role: "Lead / Senior Software Engineer",
      period: "Oct 2022 – Present",
      location: "Dubai, UAE",
      highlights: [
        "Architected and delivered Direct Remit integration from inception to production for international remittance workflows using Spring Boot, Kafka, event-driven microservices, secure API communication, and cloud-native deployment practices.",
        "Led end-to-end delivery of instant payment solutions including NPSS UAE, IMPS India, IPN Egypt, and Confirm Payee integrations.",
        "Implemented asynchronous APIs and event-driven workflows for high-volume financial transaction processing.",
        "Integrated highly secure banking communication using MTLS, PGP Encryption, encrypted payloads, JWS signatures, and XML digital signatures.",
        "Developed scalable microservices and distributed systems for payment processing and beneficiary validation.",
        "Owned complete software lifecycle from architecture and development to deployment, production support, troubleshooting, and optimization.",
        "Collaborated with business stakeholders, banking partners, and cross-functional teams to ensure regulatory compliance and successful delivery."
      ]
    },
    {
      company: "GlobalLogic, Noida, India",
      role: "Consultant Engineering",
      period: "Aug 2016 – Sep 2022",
      location: "Noida, India",
      highlights: [
        "Worked on enterprise telecom platform engineering and large-scale distributed systems.",
        "Analyzed platform-level and product-level production issues and delivered optimized technical solutions.",
        "Led migration from monolithic applications to Docker-based containerized architecture.",
        "Performed deployment, integration, and validation across Bare Metal (BM) and Virtual Machine (VM) clusters for high availability systems.",
        "Worked extensively on platform optimization, integration testing, and delivery for global telecom customers."
      ]
    },
    {
      company: "ACL-Mobile, Noida, India",
      role: "Software Engineer",
      period: "Nov 2014 – Aug 2016",
      location: "Noida, India",
      highlights: [
        "Developed enterprise banking and finance applications using Java technologies.",
        "Worked on backend services, system integrations, and customized business applications."
      ]
    },
    {
      company: "FTK-CIT, New Delhi, India",
      role: "Software Engineer",
      period: "May 2012 – Sep 2014",
      location: "New Delhi, India",
      highlights: [
        "Developed ERP systems for educational domain including inventory and purchase management modules.",
        "Worked with Java, Struts, Oracle, and enterprise application technologies."
      ]
    },
    {
      company: "MS Infosoft, Noida, India",
      role: "Software Engineer",
      period: "May 2011 – Apr 2012",
      location: "Noida, India",
      highlights: [
        "Worked on development of eCommerce applications and web-based enterprise solutions."
      ]
    }
  ],
  
  projects: [
    {
      id: "direct-remit",
      name: "Direct Remit Integration",
      client: "Emirates NBD",
      description: "Led the end-to-end implementation of Direct Remit integration from architecture design to production deployment, enabling secure cross-border remittance processing through scalable microservices. Utilized Spring Boot, Kafka, and event-driven architecture to achieve high throughput and reliability.",
      details: "Direct Remit allows instant cross-border transfers to various corridors (such as India, Egypt, UK, and others). The architecture separates transaction routing, beneficiary validation, and clearing into independent microservices. A Kafka-based pipeline is used to handle asynchronous retries and real-time status updates.",
      security: "Secured transactions using MTLS, encrypted payload payloads, and JWS (JSON Web Signature) verifying the origin of all API payloads.",
      tech: ["Spring Boot", "Kafka", "Microservices", "REST APIs", "MTLS", "JWS"]
    },
    {
      id: "npss-uae",
      name: "NPSS UAE Integration",
      client: "Emirates NBD",
      description: "Integrated UAE Central Bank's National Instant Payment System (NPSS) services for Emirates NBD bank customers.",
      details: "Enables instant peer-to-peer (P2P) transfers, QR-code payments, retail customer enrollment, and Request-to-Pay (R2P) operations. Transactions are cleared in real-time through Central Bank protocols. Highly responsive system with tight SLAs (under 2 seconds per transaction).",
      security: "Implements XML digital signatures and Mutual TLS (mTLS) channels in accordance with UAE Central Bank security mandates.",
      tech: ["Java", "Spring Boot", "Microservices", "XML Digital Signature", "mTLS", "Payments Hub"]
    },
    {
      id: "imps-india",
      name: "IMPS India Payments",
      client: "Emirates NBD",
      description: "Implemented inward and outward instant payment integrations between Emirates NBD and National Payments Corporation of India (NPCI).",
      details: "Used asynchronous APIs and event-driven workflows to route transfers to/from Indian banks instantly. Handled complex reconciliation workflows, transaction timeouts, and automated reversals.",
      security: "Uses encrypted payload communication and digital signatures to protect financial messages.",
      tech: ["Spring Boot", "Kafka", "Asynchronous APIs", "Event-Driven", "NPCI API"]
    },
    {
      id: "ipn-egypt",
      name: "IPN Egypt Payments",
      client: "Emirates NBD",
      description: "Integrated Egypt Central Bank instant payment services with secure transaction processing and beneficiary name validation.",
      details: "Developed integration modules to allow instant remittances and validation of Egypt bank accounts using Egypt's Instant Payment Network (IPN) APIs.",
      security: "Integrated banking-grade payload encryption, MTLS, and secure key exchanges.",
      tech: ["Spring Boot", "Microservices", "Security Integrations", "REST APIs"]
    },
    {
      id: "confirm-payee",
      name: "Confirm Payee (COP) London",
      client: "Emirates NBD",
      description: "Implemented secure international banking integrations in accordance with the UK's Open Banking and Confirm Payee standards.",
      details: "Helps prevent fraud and misdirected payments by verifying the account holder name before a payment is initiated.",
      security: "Designed secure communication channels using Mutual TLS (MTLS), PGP Encryption, encrypted payloads, and JWS Signatures.",
      tech: ["Java", "MTLS", "PGP Encryption", "JWS Signature", "Open Banking"]
    },
    {
      id: "banl-validation",
      name: "BANL Integration",
      client: "Emirates NBD",
      description: "Implemented beneficiary name validation integration with NPCI and Payments Hub.",
      details: "Verifies matching scores for beneficiary names against account records to comply with anti-fraud and compliance guidelines.",
      security: "Uses SOAP/XML communication secure channels with XML Digital Signatures.",
      tech: ["Java", "SOAP APIs", "XML Digital Signatures", "Payments Hub"]
    },
    {
      id: "liquidity-mgmt",
      name: "Liquidity Management Integration",
      client: "Emirates NBD",
      description: "Integrated Emirates NBD internal accounting platform with the UAE Central Bank for real-time Nostro account inquiries and financial analysis.",
      details: "Provides bank treasury with an analytical dashboard of the active cash balances held at the central bank, preventing liquidity deficits during high-volume instant clearing cycles.",
      security: "Secured via custom banking-grade secure VPNs and client certificates.",
      tech: ["Java", "Spring Boot", "REST APIs", "System Integration"]
    }
  ],
  
  achievements: [
    "Successfully delivered multiple banking and payment integrations for UAE and international payment ecosystems.",
    "Led end-to-end implementation from architecture to production deployment and post-production support.",
    "Worked on highly secure financial integrations complying with banking-grade security standards (MTLS, PGP, JWS).",
    "Contributed to migration from monolithic architecture to scalable distributed systems.",
    "Worked on both REST and SOAP integrations for international transfers."
  ],
  
  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Jamia Millia Islamia, New Delhi, India",
      year: "2011"
    },
    {
      degree: "Bachelor of Science in Electronics and Instrumentation",
      institution: "Jamia Millia Islamia, New Delhi, India",
      year: "2008"
    }
  ]
};

// API Endpoints
app.get('/api/profile', (req, res) => {
  res.json(profileData);
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Please provide name, email, and message.' });
  }
  
  const inquiry = {
    id: Date.now(),
    name,
    email,
    message,
    timestamp: new Date().toISOString()
  };
  
  const inquiriesFilePath = path.join(__dirname, 'inquiries.json');
  
  let inquiries = [];
  if (fs.existsSync(inquiriesFilePath)) {
    try {
      const fileData = fs.readFileSync(inquiriesFilePath, 'utf8');
      inquiries = JSON.parse(fileData);
    } catch (e) {
      console.error('Error reading inquiries file, resetting:', e);
    }
  }
  
  inquiries.push(inquiry);
  
  try {
    fs.writeFileSync(inquiriesFilePath, JSON.stringify(inquiries, null, 2));
    res.status(201).json({ success: true, message: 'Inquiry saved successfully!', inquiry });
  } catch (err) {
    console.error('Failed to save inquiry:', err);
    res.status(500).json({ error: 'Failed to record your inquiry. Please try again.' });
  }
});

// Fallback error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`PDF Resume available at http://localhost:${PORT}/static/RESUME.pdf`);
});
