/**
 * @file App.tsx
 * @description Root application — React Router setup with shared layout.
 *
 * ROUTING:
 *   /          → HomePage (hero + teasers)
 *   /about     → AboutPage (bio, skills, timeline, philosophy)
 *   /work      → WorkPage (project showcase)
 *   /services  → ServicesPage (skills, process, testimonial)
 *   /contact   → ContactPage (CTA, contact cards, FAQ)
 *
 * All routes share the Layout component which provides:
 *   - Fixed Navbar (top)
 *   - iOS 26 glass SideRail (left)
 *   - Footer (bottom)
 *   - ThemeSwitcher (bottom-right)
 *   - Lens magnification hook
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { Layout } from './components/layout/Layout';

/* Pages */
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { WorkPage } from './pages/WorkPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

const App: React.FC = () => (
    <MotionConfig reducedMotion="user">
        <ThemeProvider>
            <BrowserRouter>
                <Routes>
                    <Route element={<Layout />}>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/about" element={<AboutPage />} />
                        <Route path="/work" element={<WorkPage />} />
                        <Route path="/services" element={<ServicesPage />} />
                        <Route path="/contact" element={<ContactPage />} />
                        {/* Catch-all 404 route */}
                        <Route path="*" element={<NotFoundPage />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </ThemeProvider>
    </MotionConfig>
);

export default App;
