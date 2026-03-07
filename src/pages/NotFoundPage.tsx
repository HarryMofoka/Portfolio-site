/**
 * @file pages/NotFoundPage.tsx
 * @description A custom 404 error page.
 *
 * Catches any broken routes. Features a glitchy typography effect,
 * somewhat snarky copy, and a large CTA to return home safely.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Home, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { AnimatedPage } from '../components/layout/AnimatedPage';

export const NotFoundPage: React.FC = () => {
    return (
        <AnimatedPage>
            <section className="min-h-[80vh] flex flex-col items-center justify-center px-6 sm:px-8 bg-neutral-50">
                <div className="max-w-2xl mx-auto text-center">

                    {/* Glitchy Error Code */}
                    <div className="relative inline-block mb-6 group">
                        <motion.h1
                            className="text-9xl md:text-[12rem] font-black text-neutral-900 tracking-tighter mix-blend-multiply"
                            animate={{
                                x: [0, -2, 2, -1, 0, 1, 0],
                                y: [0, 1, -1, 0, -2, 0, 0]
                            }}
                            transition={{
                                duration: 0.2,
                                repeat: Infinity,
                                repeatType: "mirror",
                                repeatDelay: 3 // Random glitch every 3 seconds
                            }}
                        >
                            404
                        </motion.h1>
                        <motion.h1
                            className="absolute inset-0 text-9xl md:text-[12rem] font-black text-blue-500 tracking-tighter mix-blend-screen opacity-50"
                            animate={{
                                x: [0, 3, -3, 2, 0, -2, 0],
                                y: [0, -2, 2, 0, 1, 0, 0]
                            }}
                            transition={{
                                duration: 0.2,
                                repeat: Infinity,
                                repeatType: "mirror",
                                repeatDelay: 3.1
                            }}
                        >
                            404
                        </motion.h1>
                        <motion.h1
                            className="absolute inset-0 text-9xl md:text-[12rem] font-black text-red-500 tracking-tighter mix-blend-screen opacity-50"
                            animate={{
                                x: [0, -3, 3, -2, 0, 2, 0],
                                y: [0, 2, -2, 0, -1, 0, 0]
                            }}
                            transition={{
                                duration: 0.2,
                                repeat: Infinity,
                                repeatType: "mirror",
                                repeatDelay: 2.9
                            }}
                        >
                            404
                        </motion.h1>
                    </div>

                    {/* Copy */}
                    <div className="space-y-4 mb-12">
                        <h2 className="text-3xl md:text-4xl font-semibold text-neutral-900 tracking-tight flex items-center justify-center gap-3">
                            <AlertCircle className="w-8 h-8 text-neutral-400" />
                            Are you lost, or just testing my router?
                        </h2>
                        <p className="text-lg text-neutral-500 font-mono max-w-lg mx-auto leading-relaxed">
                            Because if you're testing it, good job. It caught this broken link perfectly.
                            The page you're looking for doesn't exist, was abducted by aliens, or I just broke something.
                        </p>
                    </div>

                    {/* CTA */}
                    <Link
                        to="/"
                        className="inline-flex items-center gap-3 px-8 py-4 bg-neutral-900 text-white rounded-full font-semibold group hover:bg-neutral-800 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-black/10"
                    >
                        <Home className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                        <span>Return to Safety (Home)</span>
                    </Link>
                </div>
            </section>
        </AnimatedPage>
    );
};
