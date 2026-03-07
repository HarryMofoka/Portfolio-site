/**
 * @file components/layout/Navbar.tsx
 * @description Top navigation bar shared across all pages.
 *
 * Uses React Router <Link> for client-side navigation (no full page reloads).
 * Active link is highlighted. External links open in new tabs with security attrs.
 */

import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV_LINKS = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/work', label: 'Work' },
    { to: '/services', label: 'Services' },
    { to: '/contact', label: 'Contact' },
] as const;

export const Navbar: React.FC = () => {
    const { pathname } = useLocation();

    return (
        <header className="fixed top-0 left-0 right-0 z-40 px-6 sm:px-12 py-5">
            <div className="max-w-[1400px] mx-auto flex justify-between items-center">
                {/* Brand */}
                <Link to="/" className="text-lg font-bold tracking-tight text-black">
                    harry.dev
                </Link>

                {/* Nav links */}
                <nav className="hidden sm:flex gap-8 text-xs font-medium uppercase tracking-wide">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            className={`transition-colors ${pathname === link.to
                                    ? 'text-black font-semibold'
                                    : 'text-neutral-500 hover:text-black'
                                }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <a
                        href="https://www.linkedin.com/in/harry-mofoka/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neutral-500 hover:text-black transition-colors"
                    >
                        LinkedIn
                    </a>
                </nav>
            </div>
        </header>
    );
};
