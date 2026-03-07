/**
 * @file themes/themeDefinitions.ts
 * @description Theme metadata and Three.js scene configuration for each theme.
 *
 * 4 THEMES:
 *   1. Light    — Clean white, current default
 *   2. Glass    — Full glassmorphism, purple/teal aurora gradient
 *   3. Midnight — Dark luxury, gold accents
 *   4. Cyber    — Neon green/cyan hacker aesthetic
 *
 * Each theme includes:
 *   - Display metadata (name, description, preview swatches)
 *   - Three.js colors (background, fog, wireframe, sparks)
 */

export interface ThreeConfig {
    clearColor: number;
    clearAlpha: number;
    fogColor: number;
    fogDensity: number;
    wireframeColor: number;
    wireframeOpacity: number;
    sparkColor: number;
    lightColor: number;
}

export interface ThemeDefinition {
    id: string;
    name: string;
    description: string;
    /** Colors used by the ThemeSwitcher preview swatches */
    preview: { bg: string; accent: string; text: string };
    /** Three.js scene colors — consumed by ThreeBackground */
    three: ThreeConfig;
}

export const themes: ThemeDefinition[] = [
    {
        id: 'light',
        name: 'Light',
        description: 'Clean & minimal',
        preview: { bg: '#ffffff', accent: '#171717', text: '#171717' },
        three: {
            clearColor: 0xffffff, clearAlpha: 1,
            fogColor: 0xffffff, fogDensity: 0.002,
            wireframeColor: 0x888888, wireframeOpacity: 0.3,
            sparkColor: 0xd4af37, lightColor: 0xd4af37,
        },
    },
    {
        id: 'glass',
        name: 'Glass Aurora',
        description: 'Frosted glassmorphism',
        preview: { bg: '#1a0a4a', accent: '#8b5cf6', text: '#e8e0f8' },
        three: {
            clearColor: 0x0f0628, clearAlpha: 0,
            fogColor: 0x0f0628, fogDensity: 0.002,
            wireframeColor: 0x8b5cf6, wireframeOpacity: 0.25,
            sparkColor: 0x14b8a6, lightColor: 0x8b5cf6,
        },
    },
    {
        id: 'midnight',
        name: 'Midnight Gold',
        description: 'Dark & luxurious',
        preview: { bg: '#0c0c0c', accent: '#d4af37', text: '#f5f0e8' },
        three: {
            clearColor: 0x0c0c0c, clearAlpha: 1,
            fogColor: 0x0c0c0c, fogDensity: 0.002,
            wireframeColor: 0xd4af37, wireframeOpacity: 0.2,
            sparkColor: 0xd4af37, lightColor: 0xd4af37,
        },
    },
    {
        id: 'cyber',
        name: 'Cyber Neon',
        description: 'Hacker vibes',
        preview: { bg: '#050505', accent: '#00ff41', text: '#e0ffe0' },
        three: {
            clearColor: 0x050505, clearAlpha: 1,
            fogColor: 0x050505, fogDensity: 0.002,
            wireframeColor: 0x00ff41, wireframeOpacity: 0.2,
            sparkColor: 0x00d4ff, lightColor: 0x00ff41,
        },
    },
    {
        id: 'matrix',
        name: 'The Matrix',
        description: 'Wake up, Neo...',
        preview: { bg: '#000000', accent: '#00ff00', text: '#00ff00' },
        three: {
            clearColor: 0x000000, clearAlpha: 1,
            fogColor: 0x002200, fogDensity: 0.005,
            wireframeColor: 0x00ff00, wireframeOpacity: 0.8,
            sparkColor: 0xffffff, lightColor: 0x00ff00,
        },
    },
];
