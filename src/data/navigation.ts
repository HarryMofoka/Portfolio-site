/**
 * @file data/navigation.ts
 * @description Navigation configuration — the single source of truth
 * for all navigation items across the site.
 *
 * WHY centralise navigation?
 * ──────────────────────────
 * Both the top header nav and the side rail consume this data.
 * If you need to add a new section, you add it here once and
 * both navigation components update automatically.
 *
 * @security External links are flagged with `isExternal: true`.
 * Components that render these links are responsible for adding
 * `target="_blank"` and `rel="noopener noreferrer"` attributes
 * to prevent reverse tabnapping attacks.
 */

import type { NavItem } from '../types';

/**
 * Side rail navigation items.
 * These appear in the iOS 26-style glass pill on large screens.
 * Each item scrolls to the corresponding section by element ID.
 */
export const sideRailItems: NavItem[] = [
    {
        id: 'home',
        label: 'Home',
        href: '/',
        icon: 'Home',
    },
    {
        id: 'work',
        label: 'Work',
        href: '/work',
        icon: 'Briefcase',
    },
    {
        id: 'about',
        label: 'About',
        href: '/about',
        icon: 'User',
    },
    {
        id: 'contact',
        label: 'Contact',
        href: '/contact',
        icon: 'Mail',
    },
];
