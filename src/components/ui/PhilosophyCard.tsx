/**
 * @file components/ui/PhilosophyCard.tsx
 * @description A single philosophy/value card for the "How I Think" section.
 *
 * Simple design: icon → title → description, with a subtle border
 * hover effect that reveals the card boundary on interaction.
 *
 * @param item - PhilosophyItem data from data/philosophy.ts
 */

import React from 'react';
import * as Icons from 'lucide-react';
import type { PhilosophyItem } from '../../types';

interface PhilosophyCardProps {
    item: PhilosophyItem;
}

export const PhilosophyCard: React.FC<PhilosophyCardProps> = ({ item }) => {
    /**
     * Dynamic icon lookup from lucide-react.
     * The `as Record<...>` cast is necessary because lucide-react's
     * module exports aren't typed as an index signature.
     */
    const IconComponent = (Icons as unknown as Record<string, React.FC<{ className?: string }>>)[item.icon];

    return (
        <div className="space-y-4 p-6 border border-neutral-100 rounded-2xl hover:border-neutral-200 transition-colors">
            {/* Icon container */}
            <div className="w-10 h-10 bg-neutral-100 rounded-lg flex items-center justify-center">
                {IconComponent && <IconComponent className="w-5 h-5 text-neutral-600" />}
            </div>

            {/* Card content */}
            <h3 className="text-lg font-semibold text-neutral-900">
                {item.title}
            </h3>
            <p className="text-sm text-neutral-500 font-mono leading-relaxed">
                {item.description}
            </p>
        </div>
    );
};
