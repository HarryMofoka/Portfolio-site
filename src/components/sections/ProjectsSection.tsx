/**
 * @file components/sections/ProjectsSection.tsx
 * @description "Selected Work" section — portfolio project showcase.
 *
 * Renders ProjectCard components from data/projects.ts in a vertical
 * stack with alternating left/right layouts (zigzag pattern).
 *
 * The "See more on LinkedIn" CTA at the bottom links externally
 * with proper security attributes.
 *
 * ADDING PROJECTS:
 *   Just add entries to data/projects.ts — no component changes needed.
 */

import React from 'react';
import { Plus } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { ProjectCard } from '../ui/ProjectCard';
import { projects } from '../../data/projects';

export const ProjectsSection: React.FC = () => (
    <section id="work" className="px-6 sm:px-8 bg-white border-t border-neutral-200">
        <div className="mx-auto max-w-6xl py-24">
            <SectionHeader
                label="Selected Work"
                heading="Projects"
                subtitle="Things I built instead of sleeping. Each one taught me something new (mostly patience)."
            />

            {/* Project cards — stacked vertically with spacing */}
            <div className="space-y-12">
                {projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>

            {/* "View all" CTA */}
            <div className="text-center mt-20">
                <a
                    href="https://www.linkedin.com/in/harry-mofoka/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-white border border-neutral-200 rounded-full text-neutral-900 hover:bg-neutral-50 transition-all font-mono text-sm shadow-sm hover:shadow-md"
                >
                    See more on LinkedIn <Plus className="w-4 h-4" />
                </a>
            </div>
        </div>
    </section>
);
