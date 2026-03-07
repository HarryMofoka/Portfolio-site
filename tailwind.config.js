/**
 * @file tailwind.config.js
 * @description Tailwind CSS v3 configuration.
 *
 * The 'content' array tells Tailwind which files to scan for class names.
 * Only classes that actually appear in your source code are included in
 * the final CSS bundle — this keeps the production stylesheet tiny.
 *
 * The 'theme.extend' block adds our custom design tokens on top of
 * Tailwind's defaults, so we still have access to all utility classes.
 */

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './index.html',
        './src/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
            /**
             * Custom font stacks:
             * - sans: Geist → Inter → system fallbacks (body text)
             * - mono: Geist Mono (code snippets, labels)
             */
            fontFamily: {
                sans: [
                    'Geist', 'Inter', 'ui-sans-serif', 'system-ui',
                    '-apple-system', 'sans-serif',
                ],
                mono: ['Geist Mono', 'monospace'],
            },
        },
    },
    plugins: [],
};
