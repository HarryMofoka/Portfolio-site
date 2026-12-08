import React, { useState, useRef, useEffect } from 'react';
import { Palette, Check } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { themes } from '../../themes/themeDefinitions';

export const ThemeSwitcher: React.FC = () => {
    const { theme, setThemeById, isEasterEggActive } = useTheme();
    const [isOpen, setIsOpen] = useState(false);
    const panelRef = useRef<HTMLDivElement>(null);

    // Hide secret 'matrix' theme in the picker unless unlocked via Konami code
    const visibleThemes = themes.filter((t) => t.id !== 'matrix' || isEasterEggActive);

    useEffect(() => {
        if (!isOpen) return undefined;
        function handleClickOutside(e: MouseEvent) {
            if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        }
        function handleKeyDown(e: KeyboardEvent) {
            if (e.key === 'Escape') setIsOpen(false);
        }
        document.addEventListener('mousedown', handleClickOutside);
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen]);

    return (
        <div ref={panelRef} className="fixed bottom-6 right-6 z-50">
            <div
                id="theme-switcher-panel"
                role="menu"
                aria-label="Theme options"
                aria-hidden={!isOpen}
                className={`absolute bottom-16 right-0 w-56 rounded-2xl p-3 mb-2 transition-all duration-300 origin-bottom-right ${
                    isOpen
                        ? 'opacity-100 scale-100 pointer-events-auto'
                        : 'opacity-0 scale-90 pointer-events-none'
                }`}
                style={{
                    background: 'rgba(30, 30, 30, 0.9)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
                }}
            >
                <p className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-3 px-1">
                    Choose Theme
                </p>
                <div className="space-y-1">
                    {visibleThemes.map((t) => {
                        const isActive = theme.id === t.id;
                        return (
                            <button
                                key={t.id}
                                type="button"
                                role="menuitemradio"
                                aria-checked={isActive}
                                aria-pressed={isActive}
                                tabIndex={isOpen ? 0 : -1}
                                onClick={() => {
                                    setThemeById(t.id);
                                    setIsOpen(false);
                                }}
                                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-left ${
                                    isActive ? 'bg-white/10' : 'hover:bg-white/5'
                                }`}
                            >
                                <div
                                    className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center"
                                    style={{
                                        background: t.preview.bg,
                                        border: `2px solid ${t.preview.accent}`,
                                        boxShadow: isActive ? `0 0 12px ${t.preview.accent}40` : 'none',
                                    }}
                                >
                                    {isActive && <Check className="w-3.5 h-3.5" style={{ color: t.preview.accent }} aria-hidden="true" />}
                                </div>
                                <div>
                                    <div className="text-sm font-medium text-white">{t.name}</div>
                                    <div className="text-[10px] text-neutral-400 font-mono">{t.description}</div>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>

            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Choose theme"
                aria-expanded={isOpen}
                aria-haspopup="menu"
                aria-controls="theme-switcher-panel"
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer"
                style={{
                    background: 'rgba(30, 30, 30, 0.55)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255,255,255,0.18)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                    transform: isOpen ? 'rotate(30deg)' : 'rotate(0deg)',
                }}
            >
                <Palette className="w-5 h-5 text-white" aria-hidden="true" />
            </button>
        </div>
    );
};
