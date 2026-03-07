/**
 * @file components/layout/SideRail.tsx
 * @description iOS 26-style liquid glass navigation rail.
 *
 * DESIGN:
 * ──────
 * A fixed vertical pill on the left edge of the screen (large screens only)
 * that provides quick section navigation. Styled with frosted glass
 * (backdrop-filter blur), magnetic hover scaling, and spring-eased tooltips.
 *
 * All visual styles are in /src/styles/glass.css. This component
 * only handles the structure and interactivity:
 *   - Renders navigation buttons from the data layer
 *   - Dynamically resolves Lucide icons by name
 *   - Smooth-scrolls to target sections on click
 *   - Forwards a ref to the <aside> for the useLensMagnify hook
 *
 * WHY forwardRef?
 * ───────────────
 * The parent (App.tsx) needs a reference to this component's <aside> DOM
 * element to pass to the useLensMagnify hook. React.forwardRef lets the
 * parent "reach in" and get that ref without breaking encapsulation.
 *
 * @see /src/styles/glass.css for all glass visual styles
 * @see /src/hooks/useLensMagnify.ts for the scroll magnification effect
 */

import React, { forwardRef } from 'react';
import * as Icons from 'lucide-react';
import { sideRailItems } from '../../data/navigation';

/**
 * Smooth-scrolls to an element by ID, with a special case for 'hero'
 * which just scrolls to the top of the page.
 */
function navigateTo(targetId: string): void {
    if (targetId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
}

/**
 * SideRail component — rendered only on lg+ screens via CSS (hidden lg:block).
 * Uses forwardRef to expose the <aside> element to the parent.
 */
export const SideRail = forwardRef<HTMLElement>((_props, ref) => (
    <aside
        ref={ref}
        className="hidden lg:block fixed left-6 top-1/2 -translate-y-1/2 z-30"
    >
        <div className="glass-rail flex flex-col gap-1 items-center">
            {sideRailItems.map((item, index) => {
                /**
                 * Dynamically resolve the Lucide icon component by name.
                 * This avoids importing every icon individually and makes
                 * adding new nav items as simple as updating the data file.
                 */
                const IconComponent = (
                    Icons as unknown as Record<string, React.FC<{ className?: string }>>
                )[item.icon];

                return (
                    <React.Fragment key={item.id}>
                        {/* Add a separator between buttons (not before the first one) */}
                        {index > 0 && <div className="glass-separator" />}

                        <button
                            className="glass-btn"
                            onClick={() => navigateTo(item.href)}
                            aria-label={`Navigate to ${item.label}`}
                            role="button"
                        >
                            {IconComponent && <IconComponent className="w-4 h-4" />}
                            <span className="glass-tooltip font-mono">{item.label}</span>
                        </button>
                    </React.Fragment>
                );
            })}
        </div>
    </aside>
));

/** Display name for React DevTools debugging */
SideRail.displayName = 'SideRail';
