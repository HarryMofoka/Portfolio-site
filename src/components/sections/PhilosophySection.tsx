/**
 * @file components/sections/PhilosophySection.tsx
 * @description "How I Think" section — communicates values and approach.
 *
 * Renders PhilosophyCard components from data/philosophy.ts
 * in a responsive 3-column grid.
 *
 * No SectionHeader subtitle here — the heading alone is
 * punchy enough: "How I Think".
 */

import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { PhilosophyCard } from '../ui/PhilosophyCard';
import { philosophyItems } from '../../data/philosophy';

export const PhilosophySection: React.FC = () => (
    <section className="bg-white border-t border-neutral-200 px-6 sm:px-8">
        <div className="max-w-6xl mx-auto py-24">
            <SectionHeader label="Philosophy" heading="How I Think" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {philosophyItems.map((item) => (
                    <PhilosophyCard key={item.id} item={item} />
                ))}
            </div>
        </div>
    </section>
);
