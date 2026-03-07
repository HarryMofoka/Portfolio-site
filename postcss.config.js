/**
 * @file postcss.config.js
 * @description PostCSS pipeline configuration.
 *
 * PostCSS transforms your CSS through a plugin pipeline:
 *   1. tailwindcss — Generates utility classes from your config
 *   2. autoprefixer — Adds vendor prefixes (-webkit-, -moz-, etc.)
 *      so you never have to write them manually
 *
 * Vite automatically picks up this config file.
 */

export default {
    plugins: {
        tailwindcss: {},
        autoprefixer: {},
    },
};
