/**
 * @file data/services.ts
 * @description Service/skill card data for the "Superpowers" section.
 *
 * Each service gets a unique visual preview in its card header:
 *   - 'code'      → Dark terminal with syntax-highlighted React snippet
 *   - 'dashboard' → Light UI mockup with auth/DB panels
 *   - 'product'   → Abstract circles representing AI / MVP / Revenue
 *
 * The `badgeColor` controls the pill accent color scheme.
 */

import type { Service } from '../types';

export const services: Service[] = [
    {
        id: 'frontend',
        title: 'React Development',
        description:
            'Building responsive, interactive UIs that make users go "ooh" instead of ' +
            '"where\'s the back button?" Clean code, scalable architecture, zero vibes-only engineering.',
        badge: 'Frontend',
        badgeColor: 'blue',
        icon: 'Code2',
        previewType: 'code',
    },
    {
        id: 'backend',
        title: 'Backend & Integrations',
        description:
            "Supabase for auth & databases, Stripe for payments. Because what's a " +
            "product if it can't take your money elegantly?",
        badge: 'Backend',
        badgeColor: 'purple',
        icon: 'Database',
        previewType: 'dashboard',
    },
    {
        id: 'product',
        title: 'Product & AI Tools',
        description:
            'From idea napkin to deployed product. I build AI-powered tools and ' +
            'business systems that actually solve problems — not just impress ' +
            'investors at pitch nights.',
        badge: 'Product',
        badgeColor: 'emerald',
        icon: 'Rocket',
        previewType: 'product',
    },
];
