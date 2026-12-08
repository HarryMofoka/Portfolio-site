import { useEffect, type RefObject } from 'react';

/**
 * iOS 26-style lens magnification along the fixed side rail.
 * Re-binds cleanly on route changes and window resizes, and respects prefers-reduced-motion.
 */
export function useLensMagnify(asideRef: RefObject<HTMLElement | null>, routeKey?: string): void {
    useEffect(() => {
        if (typeof window === 'undefined') return undefined;
        if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

        let targets: NodeListOf<HTMLElement> | null = null;
        let ticking = false;
        let active = false;

        const clearTargets = () => {
            if (!targets) return;
            targets.forEach((el) => {
                el.style.transform = '';
                el.classList.remove('lens-magnify');
            });
            targets = null;
            active = false;
        };

        const updateLens = () => {
            const aside = asideRef.current;
            if (!aside || !targets || window.innerWidth < 1024) {
                ticking = false;
                return;
            }
            const rail = aside.getBoundingClientRect();
            const railCenterY = rail.top + rail.height / 2;
            const range = rail.height * 1.4;

            targets.forEach((el) => {
                const rect = el.getBoundingClientRect();
                const elCenterY = rect.top + rect.height / 2;
                const dist = Math.abs(elCenterY - railCenterY);

                if (dist < range) {
                    let t = 1 - dist / range;
                    t = t * t * (3 - 2 * t);
                    const scale = 1 + t * 0.02;
                    el.style.transform = `scale(${scale.toFixed(4)})`;
                    el.style.transformOrigin = '0% 50%';
                } else {
                    el.style.transform = '';
                }
            });

            ticking = false;
        };

        const initTargets = () => {
            clearTargets();
            if (window.innerWidth < 1024 || !asideRef.current) return;
            targets = document.querySelectorAll<HTMLElement>(
                '#main-content h2, #main-content h3, #main-content section > div > p, #main-content .font-mono'
            );
            targets.forEach((el) => el.classList.add('lens-magnify'));
            active = true;
            updateLens();
        };

        const onScroll = () => {
            if (!active || ticking) return;
            requestAnimationFrame(updateLens);
            ticking = true;
        };

        const onResize = () => {
            if (window.innerWidth < 1024) {
                clearTargets();
            } else if (!active) {
                initTargets();
            } else {
                updateLens();
            }
        };

        // Wait briefly for route transition content to mount
        const timer = window.setTimeout(initTargets, 120);
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onResize, { passive: true });

        return () => {
            window.clearTimeout(timer);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onResize);
            clearTargets();
        };
    }, [asideRef, routeKey]);
}
