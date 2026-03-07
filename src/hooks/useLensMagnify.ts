/**
 * @file hooks/useLensMagnify.ts
 * @description Custom React hook for the iOS 26 "lens magnification" scroll effect.
 *
 * WHAT IT DOES:
 * ─────────────
 * As the user scrolls, text elements (headings, paragraphs) that fall within
 * the vertical zone of the fixed side rail get subtly scaled up (max 2%).
 * This creates the illusion of content being magnified as it passes through
 * a glass lens — similar to how iOS 26 liquid glass distorts content behind it.
 *
 * HOW IT WORKS:
 * ─────────────
 *   1. On mount, queries all eligible text elements in #main-content
 *   2. Tags them with the 'lens-magnify' CSS class (provides smooth transition)
 *   3. On scroll, calculates each element's distance from the rail center
 *   4. Applies a smoothstep-eased scale transform based on proximity
 *   5. Elements outside the detection zone get their transform reset
 *
 * PERFORMANCE:
 * ────────────
 *   - Uses requestAnimationFrame to batch DOM reads/writes
 *   - 'ticking' flag prevents RAF queue buildup
 *   - Passive scroll listener doesn't block scrolling
 *   - Only activates on large screens (≥1024px) where the rail is visible
 *
 * CLEANUP:
 * ────────
 * The effect removes the scroll listener and resets all transforms
 * on unmount, preventing memory leaks and stale styles.
 *
 * @param asideRef - A React ref pointing to the <aside> element
 *                   containing the glass rail navigation
 */

import { useEffect, type RefObject } from 'react';

export function useLensMagnify(asideRef: RefObject<HTMLElement | null>): void {
    useEffect(() => {
        /* ── Guard: only activate on large screens ── */
        if (typeof window === 'undefined' || window.innerWidth < 1024) return;

        const aside = asideRef.current;
        if (!aside) return;

        /* ── Collect target elements ── */
        const targets = document.querySelectorAll<HTMLElement>(
            '#main-content h2, #main-content h3, ' +
            '#main-content section > div > p, ' +
            '#main-content .font-mono'
        );

        /* Tag elements for CSS-driven transitions */
        targets.forEach((el) => el.classList.add('lens-magnify'));

        /* RAF throttle flag — prevents multiple frames queuing up */
        let ticking = false;

        /**
         * Core scroll handler — runs once per animation frame.
         *
         * MATH BREAKDOWN:
         *   1. Get the rail's vertical center (fixed position, never changes)
         *   2. For each target element, calculate distance from rail center
         *   3. Normalize distance to [0, 1] range within the detection zone
         *   4. Apply smoothstep: t² × (3 - 2t) — creates organic ease-in-out
         *   5. Scale = 1 + (smoothstep × 0.02) — max 2% magnification
         */
        function updateLens(): void {
            const rail = aside!.getBoundingClientRect();
            const railCenterY = rail.top + rail.height / 2;
            const range = rail.height * 1.4; // Detection zone (140% of rail height)

            targets.forEach((el) => {
                const rect = el.getBoundingClientRect();
                const elCenterY = rect.top + rect.height / 2;
                const dist = Math.abs(elCenterY - railCenterY);

                if (dist < range) {
                    /* Smoothstep interpolation for organic magnification curve */
                    let t = 1 - dist / range;
                    t = t * t * (3 - 2 * t); // Hermite smoothstep

                    const scale = 1 + t * 0.02; // Max 2% magnification
                    el.style.transform = `scale(${scale.toFixed(4)})`;
                    el.style.transformOrigin = '0% 50%'; // Scale from left edge
                } else {
                    el.style.transform = '';
                }
            });

            ticking = false;
        }

        /**
         * Scroll event handler with RAF throttling.
         * The { passive: true } option tells the browser this listener
         * won't call preventDefault(), allowing it to optimize scrolling.
         */
        function onScroll(): void {
            if (!ticking) {
                requestAnimationFrame(updateLens);
                ticking = true;
            }
        }

        window.addEventListener('scroll', onScroll, { passive: true });

        /* Run once on mount to position elements correctly */
        updateLens();

        /* ── Cleanup ── */
        return () => {
            window.removeEventListener('scroll', onScroll);
            /* Reset all transforms to avoid stale styles */
            targets.forEach((el) => {
                el.style.transform = '';
                el.classList.remove('lens-magnify');
            });
        };
    }, [asideRef]);
}
