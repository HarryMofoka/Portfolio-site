/**
 * @file data/projects.ts
 * @description Portfolio project entries.
 *
 * ADDING A NEW PROJECT:
 * ─────────────────────
 * Simply push a new object into this array. The ProjectCard component
 * and ProjectsSection will pick it up automatically.
 *
 *   1. Give it a unique `id` (used as React key)
 *   2. Alternate `layout` between 'left' and 'right' for the zigzag pattern
 *   3. Use descriptive `imageAlt` for accessibility
 *   4. Keep descriptions witty — this is Harry's portfolio after all 😄
 */

import type { Project } from '../types';

export const projects: Project[] = [
    {
        id: 'ai-resume-analyzer',
        title: 'AI Resume Analyzer',
        description:
            'An AI-powered system that roasts — I mean, *evaluates* — your resume ' +
            "against job descriptions and tells you exactly why you're not getting " +
            "callbacks. Built to make career tools accessible while secretly being " +
            "our team's Trojan horse for selling more tech services.",
        year: '2025',
        category: 'AI / Career Tech',
        technologies: ['React', 'Supabase', 'AI/ML'],
        imageUrl:
            'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=600&fit=crop',
        imageAlt: 'AI Resume Analyzer project screenshot',
        projectUrl: 'https://github.com/HarryMofoka/anyResume-AI',
        layout: 'left',
    },
    {
        id: 'business-web-systems',
        title: 'Business Web Systems',
        description:
            'Custom websites, dashboards, and payment-integrated systems for real ' +
            'businesses. You know, the kind of projects where if something breaks ' +
            'at 2 AM, someone actually notices. Keeps me humble and my error ' +
            'handling tight.',
        year: '2024-2025',
        category: 'SaaS / Business',
        technologies: ['React', 'Stripe', 'Supabase'],
        imageUrl:
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
        imageAlt: 'Business web systems dashboard screenshot',
        projectUrl: 'https://github.com/HarryMofoka/BioNex-LIMS',
        layout: 'right',
    },
    {
        id: 'landing-pages-ui-labs',
        title: 'Landing Pages & UI Labs',
        description:
            'A collection of website redesigns, experimental interfaces, and ' +
            'landing pages that I build for fun and then post on LinkedIn so ' +
            "people think I'm productive. Spoiler: it's working. Thousands of " +
            'followers and counting.',
        year: 'Ongoing',
        category: 'UI / Experiments',
        technologies: ['HTML/CSS', 'React', 'Figma'],
        imageUrl:
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop',
        imageAlt: 'Collection of landing page designs',
        projectUrl: 'https://github.com/HarryMofoka/ZENTR-LandingPage',
        layout: 'left',
    },
];
