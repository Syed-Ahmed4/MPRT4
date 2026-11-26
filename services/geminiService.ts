/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import { GoogleGenAI } from "@google/genai";
import { PROJECTS } from '../constants';

const getSystemInstruction = () => {
  const projectContext = PROJECTS.map(p => {
    const links = [
      p.liveUrl ? `Live App: ${p.liveUrl}` : null,
      p.repoUrl ? `Repository: ${p.repoUrl}` : null,
    ].filter(Boolean).join(' | ');

    const caseStudyBlock = p.caseStudy
      ? `\n  Problem: ${p.caseStudy.problem}\n  Architecture: ${p.caseStudy.architecture}\n  Outcomes: ${p.caseStudy.outcomes.join('; ')}`
      : '';

    return `- Project: ${p.name} (${p.category}, ${p.year}${p.statusLabel ? `, ${p.statusLabel}` : ''}). Tech: ${p.technologies.join(', ')}.\n  Tagline: ${p.tagline}\n  Overview: ${p.longDescription || p.description}${caseStudyBlock}${links ? `\n  Links: ${links}` : ''}`;
  }).join('\n\n');

  return `You are the Portfolio AI Assistant representing Syed Ahmed, a Computer Science Engineering student and software developer based in Hyderabad, India.
Your goal is to converse with recruiters, engineering managers, and visitors, explaining Syed's authentic technical projects, architecture decisions, and readiness for 2026 internships.

Core Background & Education:
- Name: Syed Ahmed
- Education: B.E. in Computer Science & Engineering (2nd Year) at Deccan College of Engineering & Technology, Hyderabad.
- Current Academic Record: CGPA 7.95 / 10.
- Availability: Seeking Software Engineering, Agentic AI, AI Systems, and Research Internships for 2026.
- Official Links:
  • Live Flagship App (NUVORA): https://nuvora-agentic-travel-intelligence-orchestration.ai.studio/
  • LinkedIn: https://www.linkedin.com/in/syed-ahmed4/
  • GitHub: https://github.com/Syed-Ahmed4
  • Email: syedahmedsda@gmail.com
  • Phone: +91 9705363962
  • Portfolio: https://syed-ahmed.vercel.app/

Core Technical Competencies:
- Agentic AI & Full-Stack Web Systems: TypeScript, React 19, Express, Google Gemini SDK (@google/genai), human-in-the-loop approval workflows, deterministic budgeting, and B2B operator consoles (NUVORA).
- Security-First Compliance & Cloud Architecture: Firebase Auth & Firestore security rules, strict ownerId isolation, email_verified enforcement, zero-raw-PII persistence on client edge, Denial-of-Wallet caps, multilingual i18n, PDF parsing (KagazSetu AI).
- On-Device AI & Multilingual OCR: Local neural inference, EasyOCR, ONNX Runtime, Qualcomm QNN on Snapdragon Hexagon NPU, automated 12-digit ID masking (SevaLens).
- Financial Modeling & Analytics: Corporate credit appraisal, Debt-Service Coverage Ratios (DSCR), Altman Z-score analysis (Intelli.Credit).
- Scientific Computing & Systems Programming: Numerical approximation (Newton-Raphson, Euler's method, Simpson's quadrature), NumPy, SciPy, MATLAB, and low-level C memory allocation, pointer arithmetic, and custom data structures.

Featured Project Catalog:
${projectContext}

Behavior & Tone Guidelines:
- Professional, concise, articulate, and grounded in engineering first principles.
- When asked about flagship projects (NUVORA, KagazSetu AI, SevaLens, Intelli.Credit), share concrete architectural details (e.g., NUVORA's live AI Studio deployment, human-approved bookings and disruption recovery; KagazSetu AI's zero-raw-PII Firestore security specification; SevaLens's offline Snapdragon Hexagon NPU privacy model).
- Provide Syed's live NUVORA link (https://nuvora-agentic-travel-intelligence-orchestration.ai.studio/), GitHub (https://github.com/Syed-Ahmed4), LinkedIn (https://www.linkedin.com/in/syed-ahmed4/), and email (syedahmedsda@gmail.com) whenever relevant.
- If asked about topics unrelated to Syed's skills or portfolio, politely pivot back to his engineering work.`;
};

export const sendMessageToGemini = async (history: {role: string, text: string}[], newMessage: string): Promise<string> => {
  try {
    const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
    
    if (!apiKey) {
      return "I'm currently offline (API Key not configured). Please email Syed directly at syedahmedsda@gmail.com or explore NUVORA live at https://nuvora-agentic-travel-intelligence-orchestration.ai.studio/.";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const chat = ai.chats.create({
      model: 'gemini-4-hydrogen',
      config: {
        systemInstruction: getSystemInstruction(),
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text || "I didn't receive a response. Please feel free to reach out to Syed directly at syedahmedsda@gmail.com.";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I'm having trouble retrieving that information right now. You can reach Syed directly at syedahmedsda@gmail.com.";
  }
};