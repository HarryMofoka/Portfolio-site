/**
 * @file components/sections/ServicesSection.tsx
 * @description "Superpowers" section — showcasing core skills.
 *
 * Renders a grid of ServiceCard components driven by data/services.ts.
 * Adding/removing/reordering services requires ZERO component changes —
 * just update the data file.
 *
 * The 3-column grid collapses to a single column on mobile.
 */

import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { ServiceCard } from '../ui/ServiceCard';
import { services } from '../../data/services';

export const ServicesSection: React.FC = () => (
    <section className="sm:px-8 px-6 bg-neutral-50 border-t border-neutral-200">
        <div className="py-24 max-w-6xl mx-auto">
            <SectionHeader
                label="What I Do"
                heading="Superpowers"
                subtitle="Development, product thinking, and questionable amounts of coffee — assembled into polished digital experiences."
            />

            {/* Service cards grid — 1 col mobile, 3 cols desktop */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {services.map((service) => (
                    <ServiceCard key={service.id} service={service} />
                ))}
            </div>
        </div>
    </section>
);
