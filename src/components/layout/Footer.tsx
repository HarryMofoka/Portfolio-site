/**
 * @file components/layout/Footer.tsx
 * @description Site footer with brand, copyright, availability badge, and social links.
 *
 * DESIGN ELEMENTS:
 * ────────────────
 *   - Live Status Badge: Dynamic SA Time indicator
 *   - Social links: Open in new tabs with security attributes
 *   - Two-column layout: Brand on the left, links on the right (responsive)
 *
 * @security All external links use target="_blank" with rel="noopener noreferrer"
 */

import React from 'react';
import { LiveStatusBadge } from '../components/ui/LiveStatusBadge';

/** Social media links rendered in the footer navigation */
const SOCIAL_LINKS = [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/harry-mofoka/' },
    { label: 'GitHub', href: 'https://github.com/harrymofoka' },
] as const;

export const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-white border-t border-neutral-200 px-6 sm:px-8">
            <div className="mx-auto max-w-6xl py-12 md:py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 justify-between items-center">
                    {/* ── Left: Brand + Copyright ── */}
                    <div>
                        <div className="font-bold text-lg tracking-tight mb-4">harry.dev</div>
                        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 text-sm text-neutral-500 font-mono">
                            <p>
                                &copy; {currentYear} Harry Mofoka. All rights reserved.
                            </p>
                            <div className="hidden md:block">
                                <LiveStatusBadge />
                            </div>
                        </div>
                    </div>

                    {/* ── Right: Social Links ── */}
                    <div className="flex flex-col md:flex-row gap-6 md:justify-end items-start md:items-center text-sm font-medium text-neutral-600">
                        {/* Mobile-only badge */}
                        <div className="block md:hidden">
                            <LiveStatusBadge />
                        </div>

                        {/* Social links */}
                        <nav className="flex gap-6">
                            {SOCIAL_LINKS.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-black transition uppercase text-xs font-bold tracking-wider font-mono"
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
};
