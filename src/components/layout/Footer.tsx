/**
 * @file components/layout/Footer.tsx
 * @description Site footer with brand, copyright, availability badge, and social links.
 *
 * DESIGN ELEMENTS:
 * ────────────────
 *   - Animated green dot: CSS "ping" animation signals availability
 *   - Social links: Open in new tabs with security attributes
 *   - Two-column layout: Brand on the left, links on the right (responsive)
 *
 * @security All external links use target="_blank" with rel="noopener noreferrer"
 */

import React from 'react';

/** Social media links rendered in the footer navigation */
const SOCIAL_LINKS = [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/harry-mofoka/' },
    { label: 'GitHub', href: 'https://github.com/harrymofoka' },
] as const;

export const Footer: React.FC = () => (
    <footer className="bg-white border-t border-neutral-200 px-6 sm:px-8">
        <div className="mx-auto max-w-6xl py-12 md:py-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 justify-between items-center">
                {/* ── Left: Brand + Copyright ── */}
                <div>
                    <div className="font-bold text-lg tracking-tight mb-2">harry.dev</div>
                    <p className="text-neutral-500 text-sm font-mono">
                        © {new Date().getFullYear()} All rights reserved. Built with React,
                        caffeine, and sheer determination.
                    </p>
                </div>

                {/* ── Right: Availability Badge + Social Links ── */}
                <div className="flex flex-col md:flex-row gap-6 md:justify-end items-start md:items-center text-sm font-medium text-neutral-600">
                    {/* Animated availability indicator */}
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 text-green-700 border border-green-200 text-xs font-mono">
                        <span className="relative flex h-2 w-2">
                            {/* Ping animation — expanding ring that fades out */}
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                            {/* Solid dot core */}
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                        </span>
                        Open to opportunities (and good biltong)
                    </div>

                    {/* Social links */}
                    <nav className="flex gap-6">
                        {SOCIAL_LINKS.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-black transition"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>
                </div>
            </div>
        </div>
    </footer>
);
