/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { Project, JournalArticle } from './types';

import heroBackdropImg from './src/assets/images/hero_editorial_backdrop_1795720900007.jpg';
import nuvoraImg from './src/assets/images/project_nuvora_travel_1795720899537.jpg';
import kagazsetuImg from './src/assets/images/project_kagazsetu_compliance_1795720901164.jpg';
import sevalensImg from './src/assets/images/project_sevalens_ocr_1795720899140.jpg';
import intelliCreditImg from './src/assets/images/project_intellicredit_finance_1795720902240.jpg';
import numericalImg from './src/assets/images/project_numerical_methods_1795720904074.jpg';
import cSystemsImg from './src/assets/images/project_c_systems_1795720902065.jpg';

export const HERO_IMAGE_URL = heroBackdropImg;

export const RECRUITER_METRICS = [
  {
    value: '06',
    label: 'Curated Engineering Systems',
    detail: 'Agentic AI, Compliance, Edge ML & C',
  },
  {
    value: 'Live',
    label: 'Deployed AI Studio Platform',
    detail: 'NUVORA Travel Orchestration',
  },
  {
    value: '7.95 / 10',
    label: 'B.E. Computer Science',
    detail: 'Deccan College of Eng. & Tech',
  },
  {
    value: '2026',
    label: 'Internship Availability',
    detail: 'Software, AI Systems & Research',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    name: 'NUVORA',
    tagline: 'Agentic Travel Intelligence & Orchestration Platform',
    description:
      'End-to-end AI travel platform unifying conversational discovery, multi-provider comparison, deterministic budgeting, human-approved bookings, disruption recovery, and a B2B travel agent desk.',
    longDescription:
      'Most AI travel tools stop at generating generic text itineraries that hallucinate prices or ignore real booking constraints. I built NUVORA on Google AI Studio as a structured agentic orchestration platform where conversational discovery flows directly into multi-provider comparison, deterministic budget validation, and human-in-the-loop booking checkpoints—complete with disruption recovery workflows and a dedicated B2B agent operations desk.',
    year: 2026,
    category: 'Agentic AI',
    featured: true,
    statusLabel: 'Live on AI Studio',
    imageUrl: nuvoraImg,
    technologies: [
      'TypeScript',
      'React',
      'Agentic Orchestration',
      'Deterministic Budgeting',
      'Human-in-the-Loop',
      'B2B Operations Desk',
    ],
    liveUrl: 'https://nuvora-agentic-travel-intelligence-orchestration.ai.studio/',
    repoUrl: 'https://github.com/Syed-Ahmed4?tab=repositories',
    caseStudy: {
      problem:
        'Standard LLM travel assistants produce free-form itineraries that silently violate budget ceilings, miss transfer timings, and cannot handle mid-trip flight disruptions or B2B travel desk approvals.',
      architecture:
        'Designed a multi-stage orchestration workflow separating conversational intent capture from deterministic budget arithmetic and multi-provider option comparison. Critical booking transitions require explicit human approval gates before commitment, while a parallel B2B operations desk manages active itineraries and disruption re-routing.',
      outcomes: [
        'Deployed live as an interactive web application on Google AI Studio for immediate end-to-end testing.',
        'Combines natural conversational planning with deterministic budget math to prevent price hallucinations.',
        'Supports both consumer trip orchestration and a structured B2B travel agent workflow with disruption recovery.',
      ],
    },
  },
  {
    id: 'p2',
    name: 'KagazSetu AI',
    tagline: 'Autonomous Vernacular Compliance, Tender & Citizen-Service Co-Pilot',
    description:
      'Full-stack compliance and document intelligence co-pilot built for Indian MSMEs, government contractors, and CSC / MeeSeva operators—engineered with strict zero-raw-PII Firestore security invariants.',
    longDescription:
      'Indian MSMEs, government contractors, and local MeeSeva operators spend hours cross-checking tender clauses, vernacular circulars, and citizen eligibility documents under tight deadlines. KagazSetu AI pairs client-side PDF parsing and multilingual interfaces with a server-side Gemini pipeline and hardened Firebase Firestore rules that enforce strict operator ownership while keeping raw Aadhaar, PAN, and bank details strictly ephemeral at the client edge.',
    year: 2026,
    category: 'AI Systems',
    featured: true,
    statusLabel: 'Full-Stack · Open Source',
    imageUrl: kagazsetuImg,
    technologies: [
      'React 19',
      'TypeScript',
      'Express',
      'Gemini API',
      'Firebase Firestore',
      'PDF.js',
      'Vernacular i18n',
    ],
    repoUrl: 'https://github.com/Syed-Ahmed4/Kagazsetu',
    caseStudy: {
      problem:
        'Small contractors and CSC / MeeSeva operators regularly process dense government tenders and vernacular compliance forms manually—creating high rejection rates while exposing sensitive citizen PII when uploaded to generic cloud tools.',
      architecture:
        'Built a full-stack React 19, Express, and server-side @google/genai architecture with PDF.js client-side document inspection and multilingual i18n support. Authored a formal Firestore security specification enforcing strict ownerId isolation, mandatory email verification, parent-child relational master gates on findings, field-size caps against Denial-of-Wallet abuse, and zero raw PII persistence in the database.',
      outcomes: [
        'Keeps raw Aadhaar, PAN, and banking values ephemeral on the client edge—persisting only sanitized findings and masked counts.',
        'Hardened Firestore rules verified against 12 adversarial payload scenarios (UID spoofing, shadow fields, timestamp tampering, cross-tenant reads).',
        'Delivers server-side Gemini analysis alongside vernacular operator workflows tailored to Indian compliance paperwork.',
      ],
    },
  },
  {
    id: 'p3',
    name: 'SevaLens',
    tagline: 'Offline Multilingual OCR & ID Masking for Snapdragon® PCs',
    description:
      'Privacy-first desktop document reader tailored to local eSeva service counters—extracting structured fields in English, Hindi, Urdu, and Telugu with automatic 12-digit ID masking and zero cloud calls.',
    longDescription:
      'I started SevaLens after watching local citizen service (eSeva) counters in Hyderabad scan physical ID cards and upload them to unverified third-party websites just to copy details into routine forms. SevaLens runs 100% offline using local EasyOCR across four regional languages, extracts structured applicant fields into editable JSON, masks sensitive 12-digit ID numbers, and checks for the ONNX Runtime QNN provider to prepare inference offloading to the Qualcomm Hexagon NPU.',
    year: 2026,
    category: 'AI Systems',
    statusLabel: 'Edge NPU · Open Source',
    imageUrl: sevalensImg,
    technologies: [
      'Python',
      'Streamlit',
      'EasyOCR',
      'ONNX Runtime',
      'Qualcomm QNN',
      'ID Masking',
    ],
    repoUrl: 'https://github.com/Syed-Ahmed4/SEVALENS',
    caseStudy: {
      problem:
        'Public service kiosks handle thousands of citizen identity scans every week over unstable connections, frequently leaking sensitive personal data through third-party online OCR converters.',
      architecture:
        'Engineered a local Python and Streamlit pipeline backed by open-source EasyOCR supporting English, Hindi, Urdu, and Telugu. Built rule-based field extractors for DOB, PIN codes, phone numbers, and masked 12-digit IDs with per-line confidence telemetry and native ARM64 ONNX Runtime QNN provider detection for Snapdragon Hexagon NPU targeting.',
      outcomes: [
        'Processes document scans completely offline after initial model download—ensuring zero external network transfer.',
        'Exports structured, ID-masked JSON records with an editable autofill review screen and per-line confidence readouts.',
        'Architected around native ARM64 batching targets (<1s page latency and low CPU thermal load on Snapdragon hardware).',
      ],
    },
  },
  {
    id: 'p4',
    name: 'Intelli.Credit',
    tagline: 'Corporate Credit Appraisal & Solvency Diagnostics',
    description:
      'Structured financial underwriting engine for Indian corporate borrowers—automating debt-service coverage ratios, liquidity cushions, and early credit risk screening.',
    longDescription:
      'Corporate credit evaluation in India often stalls on fragmented financial statements and repetitive ratio spreadsheets. Intelli.Credit structures balance sheet analysis by computing Debt-Service Coverage Ratios (DSCR), interest coverage, liquidity positions, and solvency risk indicators so analysts can spot cash-flow hazards before underwriting commitments.',
    year: 2025,
    category: 'Financial Tech',
    statusLabel: 'Open Source',
    imageUrl: intelliCreditImg,
    technologies: [
      'Python',
      'Financial Modeling',
      'DSCR Analysis',
      'Risk Diagnostics',
      'Data Analytics',
    ],
    repoUrl: 'https://github.com/Syed-Ahmed4/Intelli.Credit',
    caseStudy: {
      problem:
        'Manual corporate credit appraisal relies on error-prone spreadsheet transcription across multi-year balance sheets, delaying underwriting reviews and hiding leverage deterioration.',
      architecture:
        'Structured a repeatable Python appraisal pipeline ingesting corporate financial line items to compute standardized solvency, liquidity, and debt-service coverage ratios alongside Altman-style distress indicators.',
      outcomes: [
        'Standardizes DSCR, interest coverage, and liquidity cushion calculations for Indian corporate credit memos.',
        'Surfaces balance sheet risk flags early in the underwriting workflow rather than after manual review.',
      ],
    },
  },
  {
    id: 'p5',
    name: 'Numerical Methods Suite',
    tagline: 'Newton-Raphson, Euler ODE & Simpson Quadrature Analysis',
    description:
      'Comparative computational suite in Python (NumPy/SciPy) and MATLAB analyzing iterative convergence speed, step-size stability, and floating-point error propagation.',
    longDescription:
      'Built during my engineering coursework to move beyond black-box math libraries and examine how numerical solvers behave under real floating-point limits. I implemented Newton-Raphson root finding, Euler ordinary differential equation solvers, and Simpson quadrature in both Python and MATLAB, plotting convergence curves to measure the exact trade-off between iteration cost and numerical accuracy.',
    year: 2024,
    category: 'Scientific Computing',
    statusLabel: 'Academic Research',
    imageUrl: numericalImg,
    technologies: [
      'Python (NumPy, SciPy)',
      'MATLAB',
      'Matplotlib',
      'Error Convergence',
      'Numerical Quadrature',
    ],
    repoUrl: 'https://github.com/Syed-Ahmed4?tab=repositories',
    caseStudy: {
      problem:
        'Treating scientific solvers as opaque library calls hides instability, slow convergence, and floating-point truncation error on non-linear engineering equations.',
      architecture:
        'Implemented root-finding (Newton-Raphson), ODE integration (Euler), and numerical integration (Simpson’s rule) side-by-side in NumPy and MATLAB with automated residual logging and Matplotlib convergence plots.',
      outcomes: [
        'Quantified iteration-versus-precision trade-offs across varying step sizes and initial guesses.',
        'Established a clear empirical baseline comparing vectorized NumPy loops against MATLAB matrix routines.',
      ],
    },
  },
  {
    id: 'p6',
    name: 'Systems Programming in C',
    tagline: 'Memory Layout, Pointer Arithmetic & Core Data Structures',
    description:
      'From-scratch C and Java implementations of dynamic containers, balanced trees, and graph traversal algorithms focused on heap overhead and cache locality.',
    longDescription:
      'High-level productivity in Python and TypeScript is far stronger when backed by a concrete mental model of hardware memory. I wrote core data structures—dynamic arrays, linked structures, trees, and adjacency-list graphs—directly in C and Java, inspecting manual heap allocation, pointer indirection, and asymptotic complexity under real workloads.',
    year: 2024,
    category: 'Systems & Algorithms',
    statusLabel: 'Systems Core',
    imageUrl: cSystemsImg,
    technologies: [
      'C Programming',
      'Memory Management',
      'Pointers',
      'Data Structures',
      'Java',
    ],
    repoUrl: 'https://github.com/Syed-Ahmed4?tab=repositories',
    caseStudy: {
      problem:
        'Relying exclusively on garbage-collected runtimes obscures allocation cost, pointer chasing, and cache behavior when scaling algorithms.',
      architecture:
        'Implemented reusable data structures and pathfinding/sorting routines in C with explicit malloc/free lifecycle discipline, paired with clean object-oriented counterparts in Java for comparative runtime analysis.',
      outcomes: [
        'Built verified implementations of linked lists, trees, graphs, sorting, and searching without external utility libraries.',
        'Developed practical debugging discipline around pointer safety, memory leaks, and time-space trade-offs.',
      ],
    },
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 1,
    title: 'Designing Human-in-the-Loop AI: Lessons from NUVORA & KagazSetu AI',
    date: 'Agentic Architecture',
    excerpt:
      'Why reliable AI products separate probabilistic language reasoning from deterministic math, approval gates, and strict database invariants.',
    image: nuvoraImg,
    content: React.createElement(
      React.Fragment,
      null,
      React.createElement(
        'p',
        {
          className:
            'mb-6 first-letter:text-5xl first-letter:font-serif first-letter:mr-3 first-letter:float-left text-[#5D5A53] dark:text-[#ABA59B]',
        },
        'Building NUVORA and KagazSetu AI taught me the same core lesson from two very different angles: a language model should never be the final authority on budgets, bookings, or citizen identity records.'
      ),
      React.createElement(
        'p',
        { className: 'mb-6 text-[#5D5A53] dark:text-[#ABA59B]' },
        'In NUVORA, conversational travel discovery is wonderfully fluid when handled by an agent, but the moment prices and schedules enter the picture, deterministic arithmetic and explicit human-approval checkpoints have to take over. In KagazSetu AI, the same discipline applies to data safety—raw Aadhaar, PAN, and banking values stay ephemeral in the browser while Firestore rules enforce operator isolation and block adversarial payloads.'
      ),
      React.createElement(
        'blockquote',
        {
          className:
            'my-10 py-6 border-y border-[#D6D1C7] dark:border-[#2E2C28] italic text-xl text-[#2C2A26] dark:text-[#E8E4DA] font-serif',
        },
        '"Great AI engineering is mostly deciding where the model should stop and where deterministic code must guarantee correctness."'
      )
    ),
  },
  {
    id: 2,
    title: 'Why On-Device Inference Matters for Citizen Data: The SevaLens Story',
    date: 'Edge AI & Privacy',
    excerpt:
      'Building an offline, multilingual OCR workflow for local eSeva centers without sending sensitive IDs to the cloud.',
    image: sevalensImg,
    content: React.createElement(
      React.Fragment,
      null,
      React.createElement(
        'p',
        {
          className:
            'mb-6 first-letter:text-5xl first-letter:font-serif first-letter:mr-3 first-letter:float-left text-[#5D5A53] dark:text-[#ABA59B]',
        },
        'Whenever citizens in Hyderabad visit an eSeva kiosk to apply for a certificate, physical ID cards are routinely scanned and uploaded to random web portals just to copy fields into forms. That everyday privacy gap sparked SevaLens.'
      ),
      React.createElement(
        'p',
        { className: 'mb-6 text-[#5D5A53] dark:text-[#ABA59B]' },
        'Instead of building another cloud-dependent web app, I targeted local Snapdragon PCs. Using EasyOCR across English, Hindi, Urdu, and Telugu, the pipeline extracts form fields, masks 12-digit ID numbers, and exports clean JSON entirely offline—while preparing for quantized Hexagon NPU execution via ONNX Runtime QNN.'
      ),
      React.createElement(
        'blockquote',
        {
          className:
            'my-10 py-6 border-y border-[#D6D1C7] dark:border-[#2E2C28] italic text-xl text-[#2C2A26] dark:text-[#E8E4DA] font-serif',
        },
        '"Real privacy at public service counters is not a longer policy page—it is software that never transmits raw documents in the first place."'
      )
    ),
  },
  {
    id: 3,
    title: 'From Calculus to Cache Lines: Balancing C with Modern Python',
    date: 'Systems & Math',
    excerpt:
      'Why writing numerical solvers and manual memory allocators makes you sharper when building full-stack AI applications.',
    image: numericalImg,
    content: React.createElement(
      React.Fragment,
      null,
      React.createElement(
        'p',
        {
          className:
            'mb-6 first-letter:text-5xl first-letter:font-serif first-letter:mr-3 first-letter:float-left text-[#5D5A53] dark:text-[#ABA59B]',
        },
        'High-level stacks like React, TypeScript, and Python let you ship ideas quickly. Yet spending time with numerical convergence in MATLAB and manual pointer allocation in C changes how you reason about every system you touch.'
      ),
      React.createElement(
        'p',
        { className: 'mb-6 text-[#5D5A53] dark:text-[#ABA59B]' },
        'Implementing Newton-Raphson loops taught me to watch for edge-case divergence; writing trees and graphs in C forced me to respect memory lifetimes and cache locality. Both habits pay off immediately when designing low-latency AI pipelines.'
      )
    ),
  },
];

export const BRAND_NAME = 'Syed Ahmed';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/syed-ahmed4/';
export const GITHUB_PLACEHOLDER_URL = 'https://github.com/Syed-Ahmed4';
export const CONTACT_EMAIL = 'syedahmedsda@gmail.com';
export const PHONE_NUMBER = '+91 9705363962';
export const LOCATION = 'Hyderabad, India';
export const WEB3FORMS_ACCESS_KEY = 'f5ad4a82-2d8b-49f5-82d9-9e16991a9562';
