/**
 * @file pages/AboutPage.tsx
 * @description Full about page — bio, skills, philosophy, and the "how I think" section.
 *
 * Combines the AboutSection and PhilosophySection into a single deep-dive page
 * with an added timeline section showing Harry's journey.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Code2, Rocket, Share2 } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { PhilosophyCard } from '../components/ui/PhilosophyCard';
import { philosophyItems } from '../data/philosophy';
import { AnimatedPage } from '../components/layout/AnimatedPage';

const TIMELINE = [
    { year: '2022', title: 'Started the Journey', description: 'Opened VS Code for the first time. Closed it. Opened it again. Still here.' },
    { year: '2023', title: 'First Real Projects', description: 'Built actual products for actual businesses. Discovered that production bugs hit different.' },
    { year: '2024', title: 'Full-Stack & AI', description: 'Went deep on React, Supabase, Stripe. Started building AI tools. LinkedIn followers noticed.' },
    { year: '2025', title: 'Building in Public', description: 'Launching products, sharing the journey, and proving that a 22-year-old from SA can build world-class tech.' },
] as const;

const SKILLS = [
    { heading: 'STACK', items: ['React (my therapist)', 'TypeScript', 'Supabase', 'Stripe Integration', 'Three.js'] },
    { heading: 'TOOLS', items: ['VS Code', 'Figma', 'Git & GitHub', 'Vercel', 'Postman'] },
    { heading: 'INTERESTS', items: ['Product Thinking', 'AI Solutions', 'Entrepreneurship', 'UI/UX Design', 'Open Source'] },
];

export const AboutPage: React.FC = () => (
    <AnimatedPage>
        {/* ── Hero Banner ── */}
        <section className="px-6 sm:px-8 py-20 bg-white border-b border-neutral-200">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Portrait */}
                <div className="lg:col-span-5">
                    <div className="relative overflow-hidden bg-neutral-100 rounded-2xl aspect-[4/5]">
                        <div className="w-full h-full bg-gradient-to-br from-neutral-200 via-neutral-100 to-neutral-300 flex items-center justify-center">
                            <div className="text-center space-y-4">
                                <div className="w-32 h-32 mx-auto rounded-full bg-neutral-900 flex items-center justify-center">
                                    <span className="text-white text-4xl font-bold">HM</span>
                                </div>
                                <p className="text-xs text-neutral-400 font-mono">
                                    {'//'} photo loading...<br />just kidding, I&apos;m camera shy
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bio */}
                <div className="lg:col-span-7">
                    <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-neutral-900 mb-6">
                        Builder of Things That Work™
                    </h1>
                    <p className="text-lg leading-relaxed text-neutral-600 mb-8 font-mono">
                        I&apos;m Harry — a 22-year-old IT &amp; Computer Science student from
                        the beautiful chaos of South Africa. I build real products, not just
                        tutorial clones with &quot;Hello World&quot; in 47 fonts. My approach?
                        Skip the theory lecture, open VS Code, and figure it out the hard way.
                        My Google search history is basically a computer science degree at this point.
                    </p>
                    <div className="flex gap-4">
                        <Link
                            to="/work"
                            className="px-6 py-3 rounded-lg bg-neutral-900 text-white font-medium hover:bg-neutral-800 transition-colors font-mono text-sm"
                        >
                            See My Work
                        </Link>
                        <a
                            href="https://www.linkedin.com/in/harry-mofoka/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3 rounded-lg border border-neutral-200 text-neutral-900 font-medium hover:bg-neutral-50 transition-colors font-mono text-sm"
                        >
                            LinkedIn
                        </a>
                    </div>
                </div>
            </div>
        </section>

        {/* ── Skills Grid ── */}
        <section className="px-6 sm:px-8 py-20 bg-neutral-50 border-b border-neutral-200">
            <div className="max-w-6xl mx-auto">
                <SectionHeader label="Toolkit" heading="What I Work With" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {SKILLS.map((col) => (
                        <div key={col.heading} className="p-6 bg-white border border-neutral-200 rounded-2xl">
                            <h3 className="text-sm font-bold text-neutral-900 font-mono uppercase tracking-wide mb-4">{col.heading}</h3>
                            <ul className="space-y-3">
                                {col.items.map((item) => (
                                    <li key={item} className="text-sm text-neutral-500 font-mono flex items-center gap-2">
                                        <Code2 className="w-3 h-3 text-neutral-300" /> {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* ── Timeline ── */}
        <section className="px-6 sm:px-8 py-20 bg-white border-b border-neutral-200">
            <div className="max-w-6xl mx-auto">
                <SectionHeader label="Journey" heading="How I Got Here" subtitle="A brief history of bad decisions that somehow worked out." />
                <div className="space-y-0">
                    {TIMELINE.map((item, i) => (
                        <div key={item.year} className="relative flex gap-6 pb-12 last:pb-0">
                            {/* Vertical line */}
                            {i < TIMELINE.length - 1 && (
                                <div className="absolute left-5 top-12 bottom-0 w-px bg-neutral-200" />
                            )}
                            {/* Year badge */}
                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-neutral-900 text-white text-xs font-bold flex items-center justify-center font-mono z-10">
                                {item.year.slice(2)}
                            </div>
                            {/* Content */}
                            <div>
                                <h3 className="text-lg font-semibold text-neutral-900 mb-1">{item.title}</h3>
                                <p className="text-sm text-neutral-500 font-mono">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* ── Philosophy ── */}
        <section className="px-6 sm:px-8 py-20 bg-neutral-50">
            <div className="max-w-6xl mx-auto">
                <SectionHeader label="Philosophy" heading="How I Think" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {philosophyItems.map((item) => (
                        <PhilosophyCard key={item.id} item={item} />
                    ))}
                </div>
            </div>
        </section>
    </AnimatedPage>
);
