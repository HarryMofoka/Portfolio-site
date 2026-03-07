/**
 * @file App.tsx
 * @description Root application component — assembles all sections into the portfolio.
 *
 * ARCHITECTURE OVERVIEW:
 * ──────────────────────
 * The app follows a component-based architecture with clean separation:
 *
 *   src/
 *   ├── components/
 *   │   ├── layout/      → Structural components (Hero, SideRail, Footer)
 *   │   ├── sections/    → Page sections (About, Services, Projects, etc.)
 *   │   ├── ui/          → Reusable UI primitives (cards, headers)
 *   │   └── three/       → Three.js integration (3D background)
 *   ├── data/            → Static data files (projects, services, etc.)
 *   ├── hooks/           → Custom React hooks (useLensMagnify)
 *   ├── styles/          → CSS files (glass.css, index.css)
 *   └── types/           → TypeScript interfaces
 *
 * DATA FLOW:
 * ──────────
 *   data/*.ts  →  components render the data
 *   hooks/*.ts →  components use hooks for behaviour
 *   types/*.ts →  everything is type-safe
 *
 * This architecture means:
 *   ✓ Adding a project = edit data/projects.ts (no components touched)
 *   ✓ Changing a style = edit one CSS file
 *   ✓ Modifying a section = edit one component file
 *   ✓ Every piece is independently testable
 *
 * LENS MAGNIFICATION:
 * ───────────────────
 * The App holds a ref to the SideRail's <aside> element and passes it
 * to the useLensMagnify hook. This hook watches scroll position and
 * applies subtle scale transforms to text elements near the rail,
 * creating the iOS 26 glass lens effect.
 */

import React, { useRef } from 'react';

/* ── Theme System ── */
import { ThemeProvider } from './context/ThemeContext';
import { ThemeSwitcher } from './components/ui/ThemeSwitcher';

/* ── Layout Components ── */
import { Hero } from './components/layout/Hero';
import { SideRail } from './components/layout/SideRail';
import { Footer } from './components/layout/Footer';

/* ── Section Components ── */
import { AboutSection } from './components/sections/AboutSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { TestimonialSection } from './components/sections/TestimonialSection';
import { PhilosophySection } from './components/sections/PhilosophySection';
import { ContactSection } from './components/sections/ContactSection';

/* ── Custom Hooks ── */
import { useLensMagnify } from './hooks/useLensMagnify';

const App: React.FC = () => {
    /**
     * Ref to the SideRail's <aside> element.
     * This is passed to useLensMagnify so the hook knows
     * where the glass rail is positioned on screen.
     */
    const sideRailRef = useRef<HTMLElement>(null);

    /**
     * Activate the iOS 26 lens magnification effect.
     * Text elements near the side rail will subtly scale up
     * as they scroll past. See hooks/useLensMagnify.ts for details.
     */
    useLensMagnify(sideRailRef);

    return (
        <ThemeProvider>
            <div className="bg-white text-neutral-900 antialiased min-h-screen">
                <Hero />
                <SideRail ref={sideRailRef} />

                <main id="main-content" className="relative z-20 bg-white">
                    <AboutSection />
                    <ServicesSection />
                    <ProjectsSection />
                    <TestimonialSection />
                    <PhilosophySection />
                    <ContactSection />
                    <Footer />
                </main>

                {/* Floating theme picker — bottom-right corner */}
                <ThemeSwitcher />
            </div>
        </ThemeProvider>
    );
};

export default App;
