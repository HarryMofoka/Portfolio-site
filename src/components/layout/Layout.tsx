/**
 * @file components/layout/Layout.tsx
 * @description Shared page layout wrapping all routes.
 *
 * Provides consistent structure across every page:
 *   - Fixed Navbar (top)
 *   - iOS 26 glass SideRail (left, lg+)
 *   - Page content via <Outlet /> (center)
 *   - Footer (bottom)
 *   - ThemeSwitcher (bottom-right)
 *   - Lens magnification hook
 *
 * Using React Router's <Outlet> renders the matched child route
 * inside this layout, so every page gets the same shell.
 */

import React, { useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { SideRail } from './SideRail';
import { Footer } from './Footer';
import { ThemeSwitcher } from '../ui/ThemeSwitcher';
import { useLensMagnify } from '../../hooks/useLensMagnify';

export const Layout: React.FC = () => {
    const sideRailRef = useRef<HTMLElement>(null);
    const { pathname } = useLocation();

    useLensMagnify(sideRailRef);

    /**
     * Scroll to top on every navigation.
     * Without this, navigating from a scrolled page keeps the scroll position.
     */
    React.useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [pathname]);

    return (
        <div className="bg-white text-neutral-900 antialiased min-h-screen">
            <Navbar />
            <SideRail ref={sideRailRef} />

            {/* Page content — each route renders here */}
            <main id="main-content" className="relative z-20 bg-white pt-20">
                <Outlet />
            </main>

            <Footer />
            <ThemeSwitcher />
        </div>
    );
};
