/**
 * @file pages/WorkPage.tsx
 * @description Projects showcase page — all portfolio work with filtering potential.
 *
 * Renders the project cards with a hero header and a CTA at the bottom.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ProjectCard } from '../components/ui/ProjectCard';
import { projects } from '../data/projects';
import { AnimatedPage } from '../components/layout/AnimatedPage';

export const WorkPage: React.FC = () => (
    <AnimatedPage>
        {/* ── Page Header ── */}
        <section className="px-6 sm:px-8 py-20 bg-white border-b border-neutral-200">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-neutral-900 mb-4">
                    Selected Work
                </h1>
                <p className="text-lg text-neutral-500 font-mono max-w-2xl">
                    Things I built instead of sleeping. Each one taught me something new (mostly patience).
                </p>
            </div>
        </section>

        {/* ── Projects ── */}
        <section className="px-6 sm:px-8 py-20 bg-neutral-50 border-b border-neutral-200">
            <div className="max-w-6xl mx-auto space-y-20">
                {projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </section>

        {/* ── CTA ── */}
        <section className="px-6 sm:px-8 py-20 bg-white">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl font-semibold text-neutral-900 mb-4">
                    Want to see more?
                </h2>
                <p className="text-neutral-500 font-mono mb-8">
                    I post new projects and experiments regularly on LinkedIn.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                        href="https://www.linkedin.com/in/harry-mofoka/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-4 bg-neutral-900 text-white rounded-lg font-medium hover:bg-neutral-800 transition-colors font-mono text-sm inline-flex items-center gap-2 justify-center"
                    >
                        Follow on LinkedIn <ArrowRight className="w-4 h-4" />
                    </a>
                    <Link
                        to="/contact"
                        className="px-8 py-4 border border-neutral-200 text-neutral-900 rounded-lg font-medium hover:bg-neutral-50 transition-colors font-mono text-sm"
                    >
                        Get in Touch
                    </Link>
                </div>
            </div>
        </section>
    </AnimatedPage>
);
