# Mohammad Manauwar Alam — Professional Profile App

A modern, full-stack professional portfolio application built with **React** (Vite) and **Node.js** (Express), showcasing 14+ years of expertise in enterprise banking, microservices, and instant payment system integrations.

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite 8, Vanilla CSS (Glassmorphism) |
| Backend | Node.js, Express.js |
| Fonts | Google Fonts — Outfit & Inter |
| Tooling | Concurrently, Nodemon |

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
- 📬 **Contact Form** — Submits messages to local backend API

## 📁 Project Structure

```
professional-profile-app/
├── client/               # React (Vite) frontend
│   ├── public/
│   │   └── pic.jpg       # Profile picture
│   └── src/
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Hero.jsx
│       │   ├── Experience.jsx
│       │   ├── Skills.jsx
│       │   ├── Projects.jsx
│       │   ├── ResumeViewer.jsx
│       │   ├── ContactForm.jsx
│       │   └── Footer.jsx
│       ├── App.jsx
│       └── index.css
├── server/               # Node.js (Express) backend
│   ├── index.js          # API server
│   ├── RESUME.pdf        # Resume file served statically
│   └── pic.jpg           # Profile picture (static)
├── package.json          # Root scripts (concurrently)
└── README.md
```

## 🏃 Getting Started

### Prerequisites
- Node.js v18+
- npm v9+

### Installation

```bash
# Install root dependencies
npm install

# Install all sub-project dependencies
npm install --prefix client
npm install --prefix server
```

### Running Locally

```bash
# Start both frontend (Vite) and backend (Express) concurrently
npm run dev
```

| Service | URL |
|---------|-----|
| React Frontend | http://localhost:5173 |
| Express API | http://localhost:5001 |

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/profile` | Returns full structured profile JSON |
| GET | `/static/RESUME.pdf` | Downloads PDF resume |
| GET | `/static/pic.jpg` | Serves profile picture |
| POST | `/api/contact` | Saves contact inquiries to `inquiries.json` |

## 👤 About

**Mohammad Manauwar Alam** — Lead Software Engineer specializing in:
- UAE Banking & International Payment Ecosystems (Emirates NBD client — Servion Global Solutions)
- Event-Driven Architecture with Apache Kafka
- Microservices with Spring Boot & Java
- Secure API Integrations: MTLS, PGP Encryption, JWS Signatures, XML Digital Signatures
- Cloud-native deployment with OpenShift, Docker, and AWS

📍 Dubai, UAE | ✉️ manauwar.alam@outlook.com | 🔗 [linkedin.com/in/manauwar](https://linkedin.com/in/manauwar)

---

*Built with ❤️ using React + Node.js*
