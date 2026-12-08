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
import { AnimatePresence } from 'framer-motion';
import { Navbar } from './Navbar';
import { SideRail } from './SideRail';
import { Footer } from './Footer';
import { EasterEgg } from '../ui/EasterEgg';
import { MatrixRain } from '../ui/MatrixRain';
import { SiteWipe } from '../ui/SiteWipe';
import { ThemeSwitcher } from '../ui/ThemeSwitcher';
import { useLensMagnify } from '../../hooks/useLensMagnify';

export const Layout: React.FC = () => {
    const sideRailRef = useRef<HTMLElement>(null);
    const location = useLocation();

    useLensMagnify(sideRailRef, location.pathname);

    /**
     * Scroll to top on every navigation.
     * We delay this slightly (100ms) so it doesn't jump while the
     * old page is animating out.
     */
    React.useEffect(() => {
        setTimeout(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 100);
    }, [location.pathname]);

    return (
        <div className="bg-white text-neutral-900 antialiased min-h-screen">
            <Navbar />
            <SideRail ref={sideRailRef} />

            {/* Page content — wrapped in AnimatePresence for transitions */}
            <main id="main-content" className="relative z-20 bg-white pt-20 overflow-hidden">
                <AnimatePresence mode="wait">
                    <Outlet key={location.pathname} />
                </AnimatePresence>
            </main>

            {/* Matrix Digital Rain Overlay */}
            <MatrixRain />

            {/* Secret Konami Code Easter Egg */}
            <EasterEgg />

            {/* Fake Site Deletion Easter Egg */}
            <SiteWipe />

            <Footer />
            <ThemeSwitcher />
        </div>
    );
};
