/**
 * @file components/sections/AboutSection.tsx
 * @description Profile introduction section — "Builder of Things That Work™"
 *
 * LAYOUT (lg+):
 *   ┌──────────┬────────────────────────┐
 *   │ Portrait │ Title, bio, skills,    │
 *   │ (5 cols) │ and CTA buttons        │
 *   │          │ (7 cols)               │
 *   └──────────┴────────────────────────┘
 *
 * On mobile, portrait stacks above content.
 *
 * The portrait placeholder uses initials instead of a photo,
 * with a humorous caption. Replace the inner div with an <img>
 * tag when a real portrait is available.
 *
 * @security LinkedIn link opens with rel="noopener noreferrer"
 */

import React from 'react';
import { ArrowDownRight } from 'lucide-react';

/** Skills and interests data — kept here since it's section-specific */
const SKILLS = [
    { heading: 'STACK', items: ['React (my therapist)', 'Supabase', 'Stripe Integration'] },
    { heading: 'INTERESTS', items: ['Product Thinking', 'AI Solutions', 'Entrepreneurship'] },
];

export const AboutSection: React.FC = () => (
    <section id="about" className="sm:px-8 px-6 pt-20 pb-16 border-t border-neutral-100">
        <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

                {/* ── Portrait Column ── */}
                <div className="lg:col-span-5">
                    <div className="relative overflow-hidden bg-neutral-100 rounded-2xl aspect-[4/5]">
                        <div className="w-full h-full bg-gradient-to-br from-neutral-200 via-neutral-100 to-neutral-300 flex items-center justify-center">
                            <div className="text-center space-y-4">
                                {/* Initials avatar — replace with <img> when photo is ready */}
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

                {/* ── Content Column ── */}
                <div className="lg:col-span-7">
                    <div className="flex flex-col justify-center h-full">
                        {/* Visual separator */}
                        <div className="flex items-center gap-3 mb-6">
                            <ArrowDownRight className="w-4 h-4 text-neutral-400" />
                            <div className="h-px flex-1 bg-neutral-200" />
                        </div>

                        {/* Section heading */}
                        <h2 className="text-3xl font-semibold text-neutral-900 mb-6 tracking-tight">
                            Builder of Things That Work™
                        </h2>

                        {/* Bio paragraph */}
                        <p className="text-lg leading-relaxed text-neutral-600 mb-8 font-mono">
                            I&apos;m Harry — a 22-year-old IT &amp; Computer Science student from
                            the beautiful chaos of South Africa. I build real products, not just
                            tutorial clones with &quot;Hello World&quot; in 47 fonts. My approach?
                            Skip the theory lecture, open VS Code, and figure it out the hard way.
                            My Google search history is basically a computer science degree at this point.
                        </p>

                        {/* Skills columns */}
                        <div className="grid grid-cols-2 gap-4 mb-10">
                            {SKILLS.map((column) => (
                                <div key={column.heading} className="space-y-3">
                                    <h3 className="text-sm font-semibold text-neutral-900 font-mono uppercase tracking-wide">
                                        {column.heading}
                                    </h3>
                                    <ul className="text-sm text-neutral-500 space-y-2">
                                        {column.items.map((item) => (
                                            <li key={item} className="font-mono">• {item}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>

                        {/* CTA buttons */}
                        <div className="flex gap-4">
                            <a
                                href="#work"
                                className="px-6 py-3 rounded-lg bg-neutral-900 text-white font-medium hover:bg-neutral-800 transition-colors font-mono text-sm"
                            >
                                See My Work
                            </a>
                            <a
                                href="https://www.linkedin.com/in/harry-mofoka/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-6 py-3 rounded-lg border border-neutral-200 text-neutral-900 font-medium hover:bg-neutral-50 transition-colors font-mono text-sm"
                            >
                                LinkedIn (I post there a lot)
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);
