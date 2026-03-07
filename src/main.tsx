/**
 * @file main.tsx
 * @description Application entry point — the first TypeScript file Vite loads.
 *
 * Responsibilities:
 *   1. Import global styles (Tailwind base + custom CSS)
 *   2. Mount the React application into the DOM
 *   3. Wrap in StrictMode to catch potential problems during development
 *
 * React.StrictMode:
 *   - Runs effects twice in development to surface side-effect bugs
 *   - Warns about deprecated APIs
 *   - Has ZERO impact on production builds
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

/* Global styles — must be imported here so Tailwind + custom CSS are bundled */
import './index.css';
import './styles/glass.css';
import './styles/themes.css';

/**
 * Mount the React app.
 * The `!` (non-null assertion) is safe here because index.html always
 * contains <div id="root">. If it didn't, we'd want to crash early.
 */
ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
);
