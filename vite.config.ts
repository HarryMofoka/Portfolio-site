/**
 * @file vite.config.ts
 * @description Vite build tool configuration for the portfolio.
 *
 * Vite is chosen over Create React App for:
 *   - Instant dev server startup (uses native ES modules)
 *   - Lightning-fast HMR (Hot Module Replacement)
 *   - Optimized production builds via Rollup under the hood
 *
 * The React plugin enables Fast Refresh and JSX transform.
 */

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
