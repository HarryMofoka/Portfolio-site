/**
 * @file components/layout/SideRail.tsx
 * @description iOS 26-style liquid glass navigation rail — now with React Router.
 *
 * Uses React Router <Link> for page navigation and highlights the active route.
 * Forwards a ref to <aside> for the useLensMagnify hook.
 *
 * @see /src/styles/glass.css for all glass visual styles
 */

import React, { forwardRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { sideRailItems } from '../../data/navigation';

export const SideRail = forwardRef<HTMLElement>((_props, ref) => {
    const { pathname } = useLocation();

    return (
        <aside
            ref={ref}
            className="hidden lg:block fixed left-6 top-1/2 -translate-y-1/2 z-30"
        >
            <div className="glass-rail flex flex-col gap-1 items-center">
                {sideRailItems.map((item, index) => {
                    const IconComponent = (
                        Icons as unknown as Record<string, React.FC<{ className?: string }>>
                    )[item.icon];

                    const isActive = pathname === item.href;

                    return (
                        <React.Fragment key={item.id}>
                            {index > 0 && <div className="glass-separator" />}

                            <Link
                                to={item.href}
                                className={`glass-btn ${isActive ? 'glass-btn-active' : ''}`}
                                aria-label={`Navigate to ${item.label}`}
                            >
                                {IconComponent && <IconComponent className="w-4 h-4" />}
                                <span className="glass-tooltip font-mono">{item.label}</span>
                            </Link>
                        </React.Fragment>
                    );
                })}
            </div>
        </aside>
    );
});

SideRail.displayName = 'SideRail';
