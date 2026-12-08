/**
 * @file components/ui/ProjectCard.tsx
 * @description A single project showcase card with alternating layout.
 *
 * LAYOUT PATTERN:
 * ───────────────
 * Projects alternate between 'left' and 'right' layouts, creating
 * a zigzag visual pattern that guides the eye down the page:
 *
 *   Project 1: [TEXT] [IMAGE]    ← layout: 'left'
 *   Project 2: [IMAGE] [TEXT]    ← layout: 'right'
 *   Project 3: [TEXT] [IMAGE]    ← layout: 'left'
 *
 * This is achieved via CSS `order` properties that swap on `lg` breakpoint.
 *
 * HOVER EFFECTS:
 *   - Image lifts up (-translate-y-2) on card group hover
 *   - Image opacity increases from 90% → 100%
 *   - "View Project" link underlines in blue
 *
 * @security External project URLs open with rel="noopener noreferrer"
 *
 * @param project - Project data object from data/projects.ts
 */

import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { Project } from '../../types';

interface ProjectCardProps {
    project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
    /**
     * Determine CSS order classes based on layout direction.
     * On mobile (< lg), text always comes after the image.
     * On desktop (lg+), the order alternates.
     */
    const textOrder =
        project.layout === 'left'
            ? 'order-2 lg:order-1'
            : 'order-2';

    const imageOrder =
        project.layout === 'left'
            ? 'order-1 lg:order-2'
            : 'order-1';

    return (
        <div className="group grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* ── Text Column ── */}
            <div className={textOrder}>
                {/* Year + Category metadata */}
                <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs text-neutral-500 font-mono font-medium">
                        {project.year}
                    </span>
                    <div className="h-1 w-1 rounded-full bg-neutral-300" />
                    <span className="text-xs text-neutral-500 font-mono font-medium">
                        {project.category}
                    </span>
                </div>

                {/* Project title */}
                <h3 className="text-2xl font-bold text-neutral-900 mb-4">
                    {project.title}
                </h3>

                {/* Description */}
                <p className="text-neutral-600 mb-6 leading-relaxed font-mono">
                    {project.description}
                </p>

                {/* Technology tags — rendered as pills */}
                <div className="flex flex-wrap gap-2 mb-8">
                    {project.technologies.map((tech) => (
                        <span
                            key={tech}
                            className="px-3 py-1 text-xs bg-neutral-100 text-neutral-600 border border-neutral-200 rounded-full font-mono"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* CTA link */}
                {project.projectUrl && project.projectUrl !== '#' ? (
                    <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 hover:text-blue-600 transition-colors border-b border-transparent hover:border-blue-600 pb-0.5"
                    >
                        View Project <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                ) : (
                    <span className="inline-flex items-center gap-2 text-sm font-mono text-neutral-400">
                        Case Study Coming Soon
                    </span>
                )}
            </div>

            {/* ── Image Column ── */}
            <div className={imageOrder}>
                <div className="rounded-xl overflow-hidden border border-neutral-200 shadow-xl bg-neutral-50 group-hover:-translate-y-2 transition-transform duration-500">
                    <img
                        src={project.imageUrl}
                        alt={project.imageAlt}
                        className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                        loading="lazy" /* Defer off-screen image loading for performance */
                    />
                </div>
            </div>
        </div>
    );
};
