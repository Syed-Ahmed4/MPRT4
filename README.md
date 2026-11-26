# Syed Ahmed — Agentic AI, Full-Stack Systems & Scientific Computing Portfolio

[![Live Site](https://img.shields.io/badge/Live%20Site-syed--ahmed.vercel.app-2C2A26?style=for-the-badge&logo=vercel&logoColor=white)](https://syed-ahmed.vercel.app)
[![NUVORA Live](https://img.shields.io/badge/NUVORA-Launch%20Live%20App-433E38?style=for-the-badge)](https://nuvora-agentic-travel-intelligence-orchestration.ai.studio/)
[![React](https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Google Gemini](https://img.shields.io/badge/Google%20Gemini-8E75C4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)

An editorial technical portfolio showcasing flagship AI applications (**NUVORA** live on Google AI Studio and **KagazSetu AI**), privacy-first on-device OCR (**SevaLens** targeting Snapdragon® Hexagon NPU), corporate credit appraisal (**Intelli.Credit**), numerical approximation suites, and low-level C systems programming. Built with React 19, TypeScript, bespoke studio visuals, structured engineering case studies, an interactive AI assistant, and direct Web3Forms inquiry delivery.

---

## 🌟 Key Features

- **Asymmetric Flagship Spotlight**: Highlights live and flagship AI builds—[**NUVORA**](https://nuvora-agentic-travel-intelligence-orchestration.ai.studio/) (agentic travel intelligence with deterministic budgeting, human-approved bookings, disruption recovery, and a B2B agent desk) and [**KagazSetu AI**](https://github.com/Syed-Ahmed4/Kagazsetu) (vernacular Indian MSME & CSC compliance co-pilot with zero-raw-PII Firestore security)—above a curated 2-column showcase of **SevaLens**, **Intelli.Credit**, **Numerical Methods Suite**, and **Systems Programming in C**.
- **Structured Engineering Case Studies**: Every project opens into a 4-part monograph covering *Problem Context*, *System Architecture & Engineering Approach*, *Key Capabilities & Outcomes*, and *Technology Stack*, alongside direct **Launch Live App** and **Source Code** links.
- **Recruiter Proof Strip & Editorial Polish**: Full-width engineering proof metrics beneath the hero, custom bundled editorial photography across every card and article, and disciplined typography free of decorative pill clutter.
- **Dynamic Category Filtering**: Filter work across *Agentic AI*, *AI Systems*, *Financial Tech*, *Scientific Computing*, and *Systems & Algorithms*.
- **Interactive Project Shortlist & Direct Contact**: Bookmark specific projects to carry them into the [Web3Forms](https://web3forms.com/) inquiry flow, complete with honeypot protection, one-click email copy, and verified social/live links.
- **AI Portfolio Assistant**: Conversational assistant powered by `@google/genai` grounded in Syed's live apps, architecture notes, coursework, and 2026 internship availability.
- **Light & Dark Mode**: Instant switching between warm cream (`#F5F2EB`) and obsidian charcoal (`#141311`) with OS preference detection and zero flash on load.

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend Framework** | [React 19](https://react.dev/) | Component architecture, state transitions, hooks |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | Strict type checking, interfaces, safe props |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) | Responsive layout, custom typography, dark mode |
| **Bundler & Tooling** | [Vite 6](https://vitejs.dev/) | Fast dev server and bundled local media assets |
| **AI Integration** | [@google/genai](https://www.npmjs.com/package/@google/genai) | Gemini-powered portfolio assistant |
| **Form Handling** | [Web3Forms API](https://web3forms.com/) | Serverless contact and project inquiry email delivery |
| **Deployment** | [Vercel](https://vercel.com/) | Global edge hosting with single-page application routing |

---

## 📂 Project Structure

```text
├── components/
│   ├── About.tsx            # Engineering philosophy, education & technical arsenal
│   ├── Assistant.tsx        # Floating AI portfolio assistant interface
│   ├── CartDrawer.tsx       # Project shortlist drawer & inquiry initiation
│   ├── Checkout.tsx         # Detailed inquiry form with shortlisted projects
│   ├── Contact.tsx          # Web3Forms-integrated contact section & direct channels
│   ├── Footer.tsx           # Site footer with quick links & live app shortcuts
│   ├── Hero.tsx             # Editorial hero banner & recruiter proof strip
│   ├── Journal.tsx          # Technical articles & notes showcase
│   ├── JournalDetail.tsx    # Full-bleed article reading view
│   ├── Navbar.tsx           # Fixed navbar with theme toggle & shortlist counter
│   ├── ProductCard.tsx      # Flagship & standard editorial project cards
│   ├── ProductDetail.tsx    # Structured Problem / Architecture / Outcomes monograph
│   └── ProductGrid.tsx      # Asymmetric flagship spotlight & category-filtered grid
├── services/
│   └── geminiService.ts     # Google Gemini API client & structured prompt context
├── src/assets/images/       # Bespoke bundled editorial visuals for hero & projects
├── constants.ts             # Project catalog, metrics, journal data & verified URLs
├── types.ts                 # TypeScript types (Project, ProjectCaseStudy, ViewState)
├── index.html               # Entry HTML with SEO, OpenGraph & JSON-LD schema
├── index.tsx                # Application mounting entry point
├── App.tsx                  # Root component, view management & smooth scrolling
├── vercel.json              # Vercel deployment rewrites for SPA routing
├── vite.config.ts           # Vite bundler configuration & environment mappings
└── package.json             # Dependencies, scripts and package metadata
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (version `v18.0.0` or higher recommended; v20+ preferred)
- [npm](https://www.npmjs.com/) or [bun](https://bun.sh/)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Syed-Ahmed4/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables** (Optional for Gemini Assistant):
   Create a `.env.local` file in the root directory:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
   > *Note: If no API key is specified, the assistant gracefully falls back to direct email inquiries.*

4. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) (or the URL displayed in your terminal) to view the application.

5. **Build for Production**:
   ```bash
   npm run build
   ```
   The compiled assets will be output to the `dist/` directory.

6. **Preview Production Build**:
   ```bash
   npm run preview
   ```

---

## 🌐 Deployment on Vercel

This repository is optimized for one-click deployment on [Vercel](https://vercel.com):

1. Push this repository to your GitHub account.
2. In the Vercel dashboard, click **"Add New Project"** and import the repository.
3. Configure the build settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add environment variables if applicable (`GEMINI_API_KEY`).
5. Click **Deploy**.

The included `vercel.json` ensures all nested URLs and page refreshes route seamlessly to `index.html`.

---

## 📬 Contact & Connect

**Syed Ahmed**  
*Computer Science Engineer · Scientific Computing Enthusiast*  
📍 Hyderabad, India  

- **Website**: [syed-ahmed.vercel.app](https://syed-ahmed.vercel.app)
- **Email**: [syedahmedsda@gmail.com](mailto:syedahmedsda@gmail.com)
- **LinkedIn**: [linkedin.com/in/syed-ahmed4/](https://www.linkedin.com/in/syed-ahmed4/)
- **GitHub**: [github.com/Syed-Ahmed4](https://github.com/Syed-Ahmed4)

---

## 📄 License

This project is licensed under the Apache License 2.0. See project files for terms.
