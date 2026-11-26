/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

export type ProjectCategory =
  | 'Agentic AI'
  | 'AI Systems'
  | 'Financial Tech'
  | 'Scientific Computing'
  | 'Systems & Algorithms';

export interface ProjectCaseStudy {
  problem: string;
  architecture: string;
  outcomes: string[];
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  longDescription?: string;
  year: number;
  category: ProjectCategory;
  imageUrl: string;
  gallery?: string[];
  technologies: string[];
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  statusLabel?: string;
  caseStudy: ProjectCaseStudy;
}

export interface JournalArticle {
  id: number;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  content: React.ReactNode;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export type ViewState =
  | { type: 'home'; scrollTarget?: string }
  | { type: 'project'; project: Project }
  | { type: 'journal'; article: JournalArticle }
  | { type: 'contact' };
