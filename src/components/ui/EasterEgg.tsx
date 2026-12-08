/**
 * @file components/ui/EasterEgg.tsx
 * @description A hidden 'Hacker Mode' overlay triggered by the Konami Code.
 * (Up, Up, Down, Down, Left, Right, Left, Right, B, A)
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X, Code2, Coffee, Bug } from 'lucide-react';
import { useKonamiCode } from '../../hooks/useKonamiCode';
import { useTheme } from '../../context/ThemeContext';

export const EasterEgg: React.FC = () => {
    const { isEasterEggActive, setEasterEggActive } = useTheme();
    const [isActive, setIsActive] = useState(false);

    useKonamiCode(() => {
        // Toggle the matrix theme
        if (!isEasterEggActive) {
            setIsActive(true);
            setEasterEggActive(true);
        } else {
            setIsActive(false);
            setEasterEggActive(false);
        }
    });

    // Auto-dismiss pop-up after 5s and support Escape key close
    useEffect(() => {
        if (!isActive) return undefined;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setIsActive(false);
                setEasterEggActive(false);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        const timer = setTimeout(() => {
            setIsActive(false);
        }, 5000);
        return () => {
            window.removeEventListener('keydown', onKeyDown);
            clearTimeout(timer);
        };
    }, [isActive, setEasterEggActive]);

    const handleClose = () => {
        setIsActive(false);
        setEasterEggActive(false);
    };

    return (
        <AnimatePresence>
            {isActive && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center p-6">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                        className="absolute inset-0 bg-neutral-950/80 backdrop-blur-md"
                    />

                    {/* Modal */}
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-label="Secret system access unlocked"
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.95, opacity: 0, y: 10 }}
                        className="relative w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden font-mono"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-4 py-3 bg-neutral-950 border-b border-neutral-800">
                            <div className="flex items-center gap-2 text-green-400">
                                <Terminal className="w-4 h-4" aria-hidden="true" />
                                <span className="text-xs font-bold tracking-widest uppercase">Secret System Access</span>
                            </div>
                            <button
                                type="button"
                                aria-label="Close secret access modal"
                                onClick={handleClose}
                                className="p-1 text-neutral-500 hover:text-white transition-colors rounded-lg hover:bg-neutral-800"
                            >
                                <X className="w-4 h-4" aria-hidden="true" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-6 space-y-6">
                            <div>
                                <h2 className="text-2xl font-bold text-white mb-2">ACCESS GRANTED</h2>
                                <p className="text-sm text-neutral-400 leading-relaxed">
                                    You found the developer easter egg. If you&apos;re reading this, you either typed
                                    the Konami Code intentionally, or your cat stepped on the keyboard in a
                                    very statistically improbable way.
                                </p>
                            </div>

                            <div className="bg-neutral-950 rounded-xl p-4 border border-neutral-800 space-y-3 text-sm">
                                <div className="text-neutral-500 mb-2">{'// Harry\'s Top Secret Dev Stack Stats:'}</div>
                                <div className="flex items-center gap-3 text-neutral-300">
                                    <Coffee className="w-4 h-4 text-amber-500" />
                                    <span>Cups of coffee consumed building this: <strong>42</strong></span>
                                </div>
                                <div className="flex items-center gap-3 text-neutral-300">
                                    <Code2 className="w-4 h-4 text-blue-400" />
                                    <span>Number of `console.log('here')` used: <strong>Lost count</strong></span>
                                </div>
                                <div className="flex items-center gap-3 text-neutral-300">
                                    <Bug className="w-4 h-4 text-red-400" />
                                    <span>Bugs turned into "features": <strong>At least 3</strong></span>
                                </div>
                            </div>

                            <div className="text-center pt-2 border-t border-neutral-800">
                                <p className="text-xs text-neutral-500">
                                    "Code is like humor. When you have to explain it, it's bad."<br />— Cory House
                                </p>
                            </div>
                        </div>

                        {/* Matrix-y accents */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 blur-3xl -z-10 rounded-full" />
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/10 blur-3xl -z-10 rounded-full" />
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
