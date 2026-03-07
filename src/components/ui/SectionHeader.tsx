/**
 * @file components/ui/SectionHeader.tsx
 * @description Reusable section header component.
 *
 * Every major section (Services, Projects, Philosophy, etc.) starts
 * with the same visual pattern:
 *   1. A small uppercase label with a horizontal rule
 *   2. A large heading
 *   3. An optional subtitle paragraph
 *
 * Extracting this into a shared component:
 *   - Ensures visual consistency across all sections
 *   - Reduces duplicated markup
 *   - Makes it trivial to update the header style globally
 *
 * @example
 * <SectionHeader label="Selected Work" heading="Projects" />
 */

import React from 'react';

interface SectionHeaderProps {
    /** Small uppercase label (e.g., "Selected Work") */
    label: string;

    /** Main heading text (e.g., "Projects") */
    heading: string;

    /** Optional subtitle below the heading */
    subtitle?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
    label,
    heading,
    subtitle,
}) => (
    <div className="mb-16">
        {/* Label row: small text + expanding horizontal line */}
        <div className="flex items-center gap-3 mb-6">
            <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest font-mono">
                {label}
            </span>
            <div className="h-px flex-1 bg-neutral-200" />
        </div>

        {/* Main heading */}
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-neutral-900 mb-4">
            {heading}
        </h2>

        {/* Optional subtitle */}
        {subtitle && (
            <p className="text-lg text-neutral-500 font-mono max-w-2xl">
                {subtitle}
            </p>
        )}
    </div>
);
