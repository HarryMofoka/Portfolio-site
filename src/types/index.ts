/**
 * @file types/index.ts
 * @description Central type definitions for the entire portfolio application.
 *
 * WHY a single types file?
 * ─────────────────────────
 * For a project of this size, co-locating all shared types in one file:
 *   - Prevents circular imports between modules
 *   - Makes it easy to see the full data model at a glance
 *   - Simplifies refactoring (one place to update)
 *
 * For larger codebases, consider splitting into domain-specific type files
 * (e.g., types/projects.ts, types/navigation.ts).
 *
 * NAMING CONVENTION:
 *   - Interfaces for objects: PascalCase (e.g., Project, NavItem)
 *   - Union types for literals: PascalCase (e.g., BadgeColor)
 *   - Props interfaces: ComponentNameProps
 */

/* ─── Navigation ────────────────────────────────────────────────── */

/**
 * Represents a single navigation link used in both the
 * top header nav and the iOS 26-style side rail.
 */
export interface NavItem {
    /** Unique key for React rendering */
    id: string;

    /** Text shown in the nav link or tooltip */
    label: string;

    /**
     * Where the link points to:
     *   - Internal: an element ID to scroll to (e.g., 'work', 'contact')
     *   - External: a full URL (e.g., 'https://linkedin.com/...')
     */
    href: string;

    /** Lucide icon component name (e.g., 'Home', 'Briefcase') */
    icon: string;

    /** If true, the link opens in a new tab with security attributes */
    isExternal?: boolean;
}

/* ─── Projects ──────────────────────────────────────────────────── */

/**
 * Data for a single portfolio project displayed in the
 * "Selected Work" section. Adding a new project to the
 * data array automatically renders a new ProjectCard —
 * no component changes needed.
 */
export interface Project {
    id: string;
    title: string;
    description: string;

    /** Display year or range (e.g., '2025', '2024-2025', 'Ongoing') */
    year: string;

    /** Category label (e.g., 'AI / Career Tech', 'SaaS / Business') */
    category: string;

    /** Technology tags shown as pills below the description */
    technologies: string[];

    /** Unsplash or hosted image URL */
    imageUrl: string;
    imageAlt: string;

    /** Link to live project or case study */
    projectUrl: string;

    /**
     * Controls the zigzag layout pattern:
     *   - 'left': text on the left, image on the right
     *   - 'right': image on the left, text on the right
     */
    layout: 'left' | 'right';
}

/* ─── Services ──────────────────────────────────────────────────── */

/** Allowed badge color themes for service cards */
export type BadgeColor = 'blue' | 'purple' | 'emerald';

/** Visual preview types rendered in each service card header */
export type PreviewType = 'code' | 'dashboard' | 'product';

/**
 * Data for a single service/skill card in the "Superpowers" section.
 */
export interface Service {
    id: string;
    title: string;
    description: string;

    /** Short label in the colored badge (e.g., 'Frontend') */
    badge: string;

    /** Color theme for the badge pill */
    badgeColor: BadgeColor;

    /** Lucide icon name for the badge */
    icon: string;

    /** Determines which visual preview to render in the card header */
    previewType: PreviewType;
}

/* ─── Philosophy ────────────────────────────────────────────────── */

/**
 * Data for a single card in the "How I Think" philosophy section.
 */
export interface PhilosophyItem {
    id: string;
    title: string;
    description: string;

    /** Lucide icon name */
    icon: string;
}

/* ─── Social Links ──────────────────────────────────────────────── */

/**
 * A social media or contact link shown in the footer.
 */
export interface SocialLink {
    label: string;
    href: string;
}
