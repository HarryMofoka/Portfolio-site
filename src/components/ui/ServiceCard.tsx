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

import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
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

/** ─── Animated Code Preview (Frontend) ─── */
const CodePreview: React.FC = () => {
    // We want to type out the code progressively.
    const fullCode = [
        '<div className="genius">',
        '  <h1>It works!</h1>',
        '  // don\'t ask how',
        '</div>'
    ];

    // Animate lines appearing one by one
    return (
        <div className="h-48 mb-6 bg-neutral-950 rounded-xl overflow-hidden relative border border-neutral-800 flex flex-col group/code cursor-text">
            <div className="flex items-center justify-between px-3 py-2 border-b border-neutral-800 bg-neutral-900/50">
                <div className="flex gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-red-500" />
                    <div className="w-2 h-2 rounded-full bg-yellow-500" />
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                </div>
                <div className="text-[9px] font-mono text-neutral-500">App.tsx</div>
            </div>
            <div className="p-4 font-mono text-[11px] leading-relaxed text-neutral-300">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                    <span className="text-purple-400">const</span> <span className="text-blue-400">Harry</span> = () =&gt; {'{\n'}
                </motion.div>
                <div className="pl-4 border-l border-neutral-800/50 ml-1 my-1">
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                        <span className="text-purple-400">return</span> (
                    </motion.div>

                    <div className="pl-4">
                        {fullCode.map((line, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.8 + (i * 0.2), duration: 0.2 }}
                            >
                                {line.includes('//') ? (
                                    <span className="text-neutral-500">{line}</span>
                                ) : line.includes('div') ? (
                                    <>
                                        &lt;<span className="text-red-400">div</span>
                                        {line.includes('className') && (
                                            <> <span className="text-amber-400">className</span>=<span className="text-green-400">&quot;genius&quot;</span></>
                                        )}
                                        &gt;
                                    </>
                                ) : (
                                    <>
                                        &nbsp;&nbsp;&lt;<span className="text-red-400">h1</span>&gt;It works!&lt;/<span className="text-red-400">h1</span>&gt;
                                    </>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}>
                    &nbsp;&nbsp;)<br />
                    {'}'}
                </motion.div>
                {/* Blinking cursor */}
                <motion.div
                    animate={{ opacity: [1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="w-2 h-3.5 bg-neutral-500 inline-block ml-1 align-middle mt-1"
                />
            </div>
        </div>
    );
};

/** ─── Animated Dashboard Preview (Backend) ─── */
const DashboardPreview: React.FC = () => {
    return (
        <div className="h-48 mb-6 bg-neutral-100 rounded-xl overflow-hidden relative border border-neutral-100 group/dash">
            <div className="absolute inset-4 bg-white shadow-sm rounded-lg border border-neutral-200 p-3 flex flex-col">
                <div className="flex justify-between items-center mb-4">
                    <div className="flex gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-neutral-200" />
                        <div className="w-2 h-2 rounded-full bg-neutral-200" />
                    </div>
                    <div className="h-2 w-12 rounded-full bg-neutral-100" />
                </div>

                {/* Animated data flow */}
                <div className="flex-1 relative">
                    <div className="absolute inset-0 flex items-center justify-between px-2">
                        {/* Auth Node */}
                        <motion.div
                            className="w-10 h-10 rounded border-2 border-purple-100 bg-purple-50 flex items-center justify-center z-10"
                            animate={{ scale: [1, 1.05, 1], borderColor: ['#f3e8ff', '#d8b4fe', '#f3e8ff'] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <Icons.Shield className="w-4 h-4 text-purple-400" />
                        </motion.div>

                        {/* Database Node */}
                        <motion.div
                            className="w-10 h-10 rounded border-2 border-emerald-100 bg-emerald-50 flex items-center justify-center z-10"
                            animate={{ scale: [1, 1.05, 1], borderColor: ['#d1fae5', '#6ee7b7', '#d1fae5'] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        >
                            <Icons.Database className="w-4 h-4 text-emerald-400" />
                        </motion.div>
                    </div>

                    {/* Data flow connections */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
                        <path
                            d="M 40 30 C 80 30, 100 30, 180 30"
                            fill="none"
                            stroke="#f3f4f6"
                            strokeWidth="2"
                            strokeDasharray="4 4"
                        />
                        {/* Request packet */}
                        <motion.circle
                            r="3"
                            fill="#a855f7"
                            initial={{ cx: 40, cy: 30, opacity: 0 }}
                            animate={{ cx: [40, 180], cy: 30, opacity: [0, 1, 1, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: 0.5 }}
                        />
                        {/* Response packet */}
                        <motion.circle
                            r="3"
                            fill="#10b981"
                            initial={{ cx: 180, cy: 30, opacity: 0 }}
                            animate={{ cx: [180, 40], cy: 30, opacity: [0, 1, 1, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: 1.5 }}
                        />
                    </svg>
                </div>
            </div>
        </div>
    );
};

/** ─── Animated Product/MVP Preview (Product) ─── */
const ProductPreview: React.FC = () => {
    return (
        <div className="h-48 mb-6 bg-neutral-900 rounded-xl overflow-hidden relative border border-neutral-800 flex items-center justify-center p-4">
            <div className="relative w-full max-w-[180px] h-full flex items-center justify-center">
                {/* Central orbit container */}
                <div className="relative w-24 h-24">
                    {/* Pulsing background glow */}
                    <motion.div
                        className="absolute inset-0 rounded-full bg-blue-500/10 blur-xl"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0.8, 0.5] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    />

                    {/* Center Node (MVP) */}
                    <motion.div
                        className="absolute inset-0 m-auto w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.2)] z-20"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                        <Icons.Rocket className="w-5 h-5 text-neutral-900" />
                    </motion.div>

                    {/* Orbiting Satellite 1 (AI) */}
                    <motion.div
                        className="absolute inset-0 m-auto w-8 h-8 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center z-10"
                        animate={{
                            x: [40, 0, -40, 0, 40],
                            y: [0, 40, 0, -40, 0],
                        }}
                        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                    >
                        <Icons.Sparkles className="w-3.5 h-3.5 text-blue-400" />
                    </motion.div>

                    {/* Orbiting Satellite 2 (Revenue) */}
                    <motion.div
                        className="absolute inset-0 m-auto w-8 h-8 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center z-10"
                        animate={{
                            x: [-40, 0, 40, 0, -40],
                            y: [0, -40, 0, 40, 0],
                        }}
                        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                    >
                        <Icons.LineChart className="w-3.5 h-3.5 text-emerald-400" />
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

/** Renders the visual preview area based on the service's previewType */
const Preview: React.FC<{ type: Service['previewType'] }> = ({ type }) => {
    switch (type) {
        case 'code': return <CodePreview />;
        case 'dashboard': return <DashboardPreview />;
        case 'product': return <ProductPreview />;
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
