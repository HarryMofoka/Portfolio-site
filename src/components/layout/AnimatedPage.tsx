/**
 * @file components/layout/AnimatedPage.tsx
 * @description Framer Motion wrapper for page transitions.
 *
 * Wraps every page component so that when React Router changes routes,
 * the old page fades/scales out and the new page slides up and fades in.
 *
 * ANIMATION:
 *   - Initial: Transparent, slightly lower, slightly scaled down
 *   - Animate: Fully opaque, original position, full scale
 *   - Exit: Transparent, moving slightly up to imply forward motion
 *
 * Easing uses a subtle spring for that tactile "Apple/desktop" feel.
 */

import React from 'react';
import { motion } from 'framer-motion';

const pageVariants = {
    initial: {
        opacity: 0,
        y: 15, // Start slightly lower
        scale: 0.98,
        filter: 'blur(4px)',
    },
    animate: {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        transition: {
            duration: 0.4,
            ease: [0.34, 1.56, 0.64, 1] as const, // Spring easing matches the glass.css buttons
        },
    },
    exit: {
        opacity: 0,
        y: -10, // Move up slightly on exit
        scale: 0.98,
        filter: 'blur(4px)',
        transition: {
            duration: 0.3,
            ease: [0.32, 0.72, 0, 1] as const, // Expo out
        },
    },
};

export const AnimatedPage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <motion.div
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            /**
             * w-full ensures the animated div takes up the full width,
             * preventing layout shifts during the transition.
             */
            className="w-full"
        >
            {children}
        </motion.div>
    );
};
