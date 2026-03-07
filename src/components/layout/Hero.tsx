/**
 * @file components/layout/Hero.tsx
 * @description Full-screen hero section — the first thing visitors see.
 *
 * STRUCTURE:
 * ──────────
 *   ┌────────────────────────────────┐
 *   │ harry.dev          about | ... │  ← Top nav
 *   │                                │
 *   │      [ 3D Torus Knot ]         │  ← ThreeBackground
 *   │                                │
 *   │ Tagline          Full-Stack Dev│  ← Hero footer
 *   │ [Explore ↓]   & Product Builder│
 *   └────────────────────────────────┘
 *
 * The hero fills the full viewport (h-screen) and contains the
 * 3D background within its bounds. pointer-events-none on the header
 * ensures clicks pass through to the 3D canvas, while the nav and
 * text areas re-enable pointer events.
 *
 * @security All external links include rel="noopener noreferrer"
 * to prevent reverse tabnapping attacks.
 */

import React from 'react';
import { ThreeBackground } from '../three/ThreeBackground';
import { topNavItems } from '../../data/navigation';

/**
 * Smooth-scrolls to an element by its ID.
 * Falls back gracefully if the element doesn't exist in the DOM.
 */
function scrollToSection(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export const Hero: React.FC = () => (
    <header
        id="hero"
        className="relative w-full h-screen flex flex-col justify-between p-6 sm:p-12 z-10 pointer-events-none overflow-hidden bg-white"
    >
        {/* ── 3D Animated Background ── */}
        <ThreeBackground />

        {/* ── Top Navigation Bar ── */}
        <div className="flex justify-between items-start pointer-events-auto w-full max-w-[1400px] mx-auto z-10">
            <div className="text-lg font-bold tracking-tight text-black">
                harry.dev
            </div>
            <nav className="hidden sm:flex gap-8 text-xs font-medium text-neutral-500 uppercase tracking-wide">
                {topNavItems.map((item) =>
                    item.isExternal ? (
                        /* External links open in new tab with security attributes */
                        <a
                            key={item.id}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-black transition-colors"
                        >
                            {item.label}
                        </a>
                    ) : (
                        /* Internal links smooth-scroll to their target section */
                        <button
                            key={item.id}
                            onClick={() => scrollToSection(item.href)}
                            className="hover:text-black transition-colors cursor-pointer bg-transparent border-none"
                        >
                            {item.label}
                        </button>
                    ),
                )}
            </nav>
        </div>

        {/* ── Hero Footer: Tagline + Title ── */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-12 pointer-events-auto w-full max-w-[1400px] mx-auto mb-4 z-10">
            {/* Left: Short bio + explore CTA */}
            <div className="max-w-xs space-y-8">
                <p className="text-sm leading-relaxed text-neutral-600 font-medium">
                    22-year-old IT student from South Africa who turns caffeine into code
                    and ideas into products people actually use. Currently building things
                    that make businesses say &quot;wait, how much would that normally cost?&quot;
                </p>
                <button
                    onClick={() => scrollToSection('main-content')}
                    className="group flex items-center gap-2 text-xs font-bold tracking-widest uppercase border-b border-black pb-1 hover:text-neutral-600 hover:border-neutral-400 transition-all cursor-pointer bg-transparent"
                >
                    Explore{' '}
                    <span className="group-hover:translate-y-0.5 transition-transform duration-300">
                        ↓
                    </span>
                </button>
            </div>

            {/* Right: Big role title */}
            <div className="text-right">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tighter leading-[0.85] text-black">
                    <span className="block">Full-Stack Dev</span>
                    <span className="block">&amp; Product Builder</span>
                </h1>
                <p className="text-2xl md:text-4xl text-neutral-400 font-normal mt-3 tracking-tight">
                    since load shedding
                </p>
            </div>
        </div>
    </header>
);
