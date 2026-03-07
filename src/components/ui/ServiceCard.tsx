/**
 * @file components/ui/ServiceCard.tsx
 * @description A single service/skill card with animated preview header.
 *
 * Each card has three visual parts:
 *   1. Preview header — changes based on `previewType`:
 *      - 'code': Dark terminal with syntax-highlighted JSX
 *      - 'dashboard': Light UI mockup with labelled panels
 *      - 'product': Abstract circles (AI / MVP / Revenue)
 *   2. Badge — colored pill with icon and label
 *   3. Body — title + description text
 *
 * The card lifts on hover (via shadow transition) for visual feedback.
 *
 * @param service - Service data object from data/services.ts
 */

import React from 'react';
import * as Icons from 'lucide-react';
import type { Service } from '../../types';

interface ServiceCardProps {
    service: Service;
}

/**
 * Maps badge color names to Tailwind class sets.
 * Using a lookup object instead of template literals ensures
 * Tailwind's JIT compiler can detect these classes statically.
 *
 * WHY NOT template literals?
 *   ❌ `bg-${color}-50`  → Tailwind can't detect this at build time
 *   ✓  BADGE_STYLES[color] → Classes are visible in source code
 */
const BADGE_STYLES = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    purple: 'bg-purple-50 text-purple-600 border-purple-100',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
} as const;

/** Renders the visual preview area based on the service's previewType */
const Preview: React.FC<{ type: Service['previewType'] }> = ({ type }) => {
    switch (type) {
        case 'code':
            return (
                <div className="h-48 mb-6 bg-neutral-900 rounded-xl overflow-hidden relative border border-neutral-800 flex flex-col">
                    {/* macOS-style traffic light buttons */}
                    <div className="flex items-center px-3 py-2 border-b border-neutral-800 bg-neutral-900/50">
                        <div className="flex gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-red-500" />
                            <div className="w-2 h-2 rounded-full bg-yellow-500" />
                            <div className="w-2 h-2 rounded-full bg-green-500" />
                        </div>
                    </div>
                    {/* Syntax-highlighted code snippet */}
                    <div className="p-3 font-mono text-[10px] text-neutral-400 leading-relaxed">
                        <span className="text-purple-400">const</span>{' '}
                        <span className="text-blue-400">Harry</span> = () =&gt; {'{\n'}
                        &nbsp;&nbsp;<span className="text-purple-400">return</span> (<br />
                        &nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-red-400">div</span>{' '}
                        <span className="text-amber-400">className</span>=
                        <span className="text-green-400">&quot;genius&quot;</span>&gt;<br />
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-red-400">h1</span>&gt;
                        It works!&lt;/<span className="text-red-400">h1</span>&gt;<br />
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                        <span className="text-neutral-600">{'// don\'t ask how'}</span><br />
                        &nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span className="text-red-400">div</span>&gt;<br />
                        &nbsp;&nbsp;)<br />
                        {'}'}
                    </div>
                </div>
            );

        case 'dashboard':
            return (
                <div className="h-48 mb-6 bg-neutral-100 rounded-xl overflow-hidden relative border border-neutral-100">
                    <div className="absolute inset-4 bg-white shadow-sm rounded-lg border border-neutral-200 p-3">
                        <div className="flex gap-1.5 mb-3">
                            <div className="w-2 h-2 rounded-full bg-red-400/80" />
                            <div className="w-2 h-2 rounded-full bg-amber-400/80" />
                            <div className="w-2 h-2 rounded-full bg-green-400/80" />
                        </div>
                        <div className="space-y-2">
                            <div className="h-2 w-1/3 bg-neutral-200 rounded-full" />
                            <div className="grid grid-cols-2 gap-2">
                                <div className="h-16 bg-neutral-50 rounded border border-neutral-100 flex items-center justify-center">
                                    <span className="text-[8px] font-mono text-neutral-400">AUTH</span>
                                </div>
                                <div className="h-16 bg-neutral-50 rounded border border-neutral-100 flex items-center justify-center">
                                    <span className="text-[8px] font-mono text-neutral-400">DB</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            );

        case 'product':
            return (
                <div className="h-48 mb-6 bg-neutral-100 rounded-xl overflow-hidden relative border border-neutral-100 flex items-center justify-center p-4">
                    <div className="grid grid-cols-3 gap-3 w-full max-w-[200px]">
                        <div className="aspect-square rounded-full bg-neutral-900 shadow-lg flex items-center justify-center">
                            <span className="text-white text-[10px] font-mono">AI</span>
                        </div>
                        <div className="aspect-square rounded-full bg-neutral-400 shadow-lg flex items-center justify-center">
                            <span className="text-white text-[10px] font-mono">MVP</span>
                        </div>
                        <div className="aspect-square rounded-full bg-neutral-200 shadow-lg flex items-center justify-center">
                            <span className="text-neutral-600 text-[10px] font-mono">💰</span>
                        </div>
                        <div className="col-span-3 h-2 rounded-full bg-gradient-to-r from-neutral-900 via-neutral-500 to-neutral-200 mt-2" />
                    </div>
                </div>
            );
    }
};

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
    /**
     * Dynamically resolve the Lucide icon component.
     * Icons are tree-shakeable — only imported icons are bundled.
     */
    const IconComponent = (Icons as unknown as Record<string, React.FC<{ className?: string }>>)[service.icon];

    return (
        <div className="group bg-white border border-neutral-200 rounded-2xl p-6 hover:shadow-xl transition-all duration-300">
            {/* Visual preview header */}
            <Preview type={service.previewType} />

            {/* Colored badge pill */}
            <div
                className={`inline-flex gap-2 px-3 py-1 rounded-full text-xs font-medium font-mono mb-4 border ${BADGE_STYLES[service.badgeColor]}`}
            >
                {IconComponent && <IconComponent className="w-3 h-3" />}
                {service.badge}
            </div>

            {/* Card body */}
            <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                {service.title}
            </h3>
            <p className="text-neutral-500 text-sm leading-relaxed font-mono">
                {service.description}
            </p>
        </div>
    );
};
