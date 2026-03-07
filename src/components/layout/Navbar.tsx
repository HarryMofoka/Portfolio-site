/**
 * @file components/layout/Navbar.tsx
 * @description Top navigation bar shared across all pages.
 *
 * Provides a responsive layout:
 *   - Desktop: Horizontal links
 *   - Mobile: Glassmorphic hamburger menu overlay with scroll-locking
 */

import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/work', label: 'Work' },
    { to: '/services', label: 'Services' },
    { to: '/contact', label: 'Contact' },
] as const;

export const Navbar: React.FC = () => {
    const { pathname } = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        // Cleanup in case component unmounts while menu is open
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMobileMenuOpen]);

    // Close mobile menu automatically on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [pathname]);

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-50 px-6 sm:px-12 py-5 pointer-events-none">
                <div className="max-w-[1400px] mx-auto flex justify-between items-center relative z-50">
                    {/* Brand */}
                    <Link to="/" className="text-lg font-bold tracking-tight text-black pointer-events-auto">
                        harry.dev
                    </Link>

                    {/* Desktop Nav links */}
                    <nav className="hidden lg:flex gap-8 text-xs font-medium uppercase tracking-wide pointer-events-auto">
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

                    {/* Mobile Hamburger Trigger */}
                    <button
                        className="lg:hidden p-2 -mr-2 text-neutral-900 pointer-events-auto z-50 hover:bg-neutral-100 rounded-full transition-colors relative"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle mobile menu"
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </header>

            {/* Mobile Menu Fullscreen Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 z-40 lg:hidden bg-white/95 backdrop-blur-xl flex flex-col justify-center items-center pointer-events-auto"
                    >
                        <nav className="flex flex-col items-center gap-8 text-xl font-medium tracking-wide">
                            {NAV_LINKS.map((link) => (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    className={`transition-colors ${pathname === link.to
                                        ? 'text-black font-bold scale-110 transition-transform'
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
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
