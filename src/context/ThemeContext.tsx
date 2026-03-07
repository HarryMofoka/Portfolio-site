/**
 * @file context/ThemeContext.tsx
 * @description React context for global theme state with localStorage persistence.
 *
 * HOW IT WORKS:
 *   1. Reads saved theme from localStorage on mount (defaults to 'light')
 *   2. Sets `data-theme` attribute on <html> so CSS can target it
 *   3. Exposes `theme` (current ThemeDefinition) and `setThemeById` to children
 *   4. Persists selection to localStorage for return visits
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { themes, type ThemeDefinition } from '../themes/themeDefinitions';

interface ThemeContextValue {
    theme: ThemeDefinition;
    setThemeById: (id: string) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = 'harry-portfolio-theme';

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [themeId, setThemeId] = useState<string>(() => {
        try { return localStorage.getItem(STORAGE_KEY) || 'light'; }
        catch { return 'light'; }
    });

    const theme = themes.find((t) => t.id === themeId) ?? themes[0];

    const setThemeById = useCallback((id: string) => {
        setThemeId(id);
        try { localStorage.setItem(STORAGE_KEY, id); } catch { /* storage full */ }
    }, []);

    /* Apply data-theme attribute to <html> for CSS selectors */
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme.id);
    }, [theme.id]);

    return (
        <ThemeContext.Provider value={{ theme, setThemeById }}>
            {children}
        </ThemeContext.Provider>
    );
};

/** Hook to access theme state — must be used inside ThemeProvider */
export function useTheme(): ThemeContextValue {
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error('useTheme must be used within a ThemeProvider');
    return ctx;
}
