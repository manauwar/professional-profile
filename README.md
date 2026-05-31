# Mohammad Manauwar Alam — Professional Profile App

A modern professional portfolio application built with **React** (Vite), showcasing 14+ years of expertise in enterprise banking, microservices, and instant payment system integrations.

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite 8, Vanilla CSS (Glassmorphism) |
| Fonts | Google Fonts — Outfit & Inter |
| Tooling | Vite |

## ✨ Features

- 🎨 **Premium Light Theme** — Soft glassmorphism design with Indigo/Violet accents
- 👤 **Profile Picture** — Real photo rendered in hero card
- 📋 **Experience Timeline** — Interactive professional history from 2011–Present
- 🛠️ **Skills Explorer** — Filterable skills board across 6 technology categories
- 💳 **Banking Projects Showcase** — 7 key payment integrations with architecture flowcharts:
  - Direct Remit (Cross-border Remittance)
  - NPSS UAE (Central Bank Instant Payments)
  - IMPS India (NPCI Integration)
  - IPN Egypt (Egypt Central Bank)
  - Confirm Payee London (Open Banking)
  - BANL Validation (Beneficiary Name Lookup)
  - Liquidity Management (Nostro Monitoring)
- 📄 **Resume Viewer** — Preview and download `RESUME.pdf`
- 📬 **Contact Form** — Opens the user’s email client with a prefilled message

## 📁 Project Structure

```
professional-profile-app/
├── public/
│   ├── pic.jpg       # Profile picture
│   └── RESUME.pdf    # Downloadable resume
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Experience.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── ResumeViewer.jsx
│   │   ├── ContactForm.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── profileData.js
│   ├── utils/
│   │   └── agentLogic.js
│   ├── App.jsx
│   └── index.css
├── package.json
└── README.md
```

## 🏃 Getting Started

### Prerequisites
- Node.js v18+
- npm v9+

### Installation

```bash
npm install
```

### Running Locally

```bash
npm run dev
```

| Service | URL |
|---------|-----|
| React Frontend | http://localhost:5173 |

### Frontend-only behavior

- All profile data is loaded directly in the React application.
- Resume download is served from `/RESUME.pdf`.
- Contact form uses a `mailto:` link to open the user’s email client.

## 👤 About

**Mohammad Manauwar Alam** — Lead Software Engineer specializing in:
- UAE Banking & International Payment Ecosystems (Emirates NBD client — Servion Global Solutions)
- Event-Driven Architecture with Apache Kafka
- Microservices with Spring Boot & Java
- Secure API Integrations: MTLS, PGP Encryption, JWS Signatures, XML Digital Signatures
- Cloud-native deployment with OpenShift, Docker, and AWS

📍 Dubai, UAE | ✉️ manauwar.alam@outlook.com | 🔗 [linkedin.com/in/manauwar](https://linkedin.com/in/manauwar)

---

*Built with ❤️ using React + Vite*
