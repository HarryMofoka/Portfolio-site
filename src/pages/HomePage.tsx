/**
 * @file pages/HomePage.tsx
 * @description Landing page — Hero with 3D background + teaser cards linking to other pages.
 *
 * The hero section fills the viewport, then below it are three "teaser" cards
 * that link to Work, About, and Services pages. This gives visitors a taste
 * of each section while encouraging deeper exploration.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, User, Zap } from 'lucide-react';
import { ThreeBackground } from '../components/three/ThreeBackground';
import { AnimatedPage } from '../components/layout/AnimatedPage';

const TEASERS = [
    {
        to: '/work',
        icon: Briefcase,
        title: 'Selected Work',
        description: 'AI tools, business platforms, and UI experiments that prove I do more than just watch tutorials.',
        cta: 'View Projects',
    },
    {
        to: '/about',
        icon: User,
        title: 'About Me',
        description: "22-year-old South African builder who turns caffeine and Stack Overflow into production code.",
        cta: 'Read More',
    },
    {
        to: '/services',
        icon: Zap,
        title: 'Superpowers',
        description: 'React, Supabase, Stripe, AI — the full stack of things that make products actually work.',
        cta: 'See Skills',
    },
] as const;

export const HomePage: React.FC = () => (
    <AnimatedPage>
        {/* ── Hero Section ── */}
        <section className="relative w-full h-screen flex flex-col justify-between p-6 sm:p-12 -mt-20 pointer-events-none overflow-hidden bg-white">
            <ThreeBackground />

            {/* Spacer for the fixed navbar */}
            <div className="h-12" />

            {/* Hero footer */}
            <div className="flex flex-col md:flex-row justify-between items-end gap-12 pointer-events-auto w-full max-w-[1400px] mx-auto mb-4 z-10">
                <div className="max-w-xs space-y-8">
                    <p className="text-sm leading-relaxed text-neutral-600 font-medium">
                        22-year-old IT student from South Africa who turns caffeine into code
                        and ideas into products people actually use. Currently building things
                        that make businesses say &quot;wait, how much would that normally cost?&quot;
                    </p>
                    <Link
                        to="/work"
                        className="group flex items-center gap-2 text-xs font-bold tracking-widest uppercase border-b border-black pb-1 hover:text-neutral-600 hover:border-neutral-400 transition-all"
                    >
                        Explore my work{' '}
                        <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                    </Link>
                </div>

                <div className="text-right">
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tighter leading-[0.85] text-black">
                        <span className="block">Full-Stack Dev</span>
                        <span className="block">&amp; Product Builder</span>
                    </h1>
                    <p className="text-2xl md:text-4xl text-neutral-400 font-normal mt-3 tracking-tight">
                        since load shedding
                    </p>
                </div>
            </div>
        </section>

        {/* ── Teaser Cards ── */}
        <section className="px-6 sm:px-8 py-24 bg-neutral-50 border-t border-neutral-200">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {TEASERS.map((teaser) => (
                        <Link
                            key={teaser.to}
                            to={teaser.to}
                            className="group block p-8 bg-white border border-neutral-200 rounded-2xl hover:shadow-xl transition-all duration-300"
                        >
                            <div className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-neutral-900 group-hover:text-white transition-colors">
                                <teaser.icon className="w-5 h-5" />
                            </div>
                            <h3 className="text-xl font-semibold text-neutral-900 mb-3">{teaser.title}</h3>
                            <p className="text-sm text-neutral-500 font-mono leading-relaxed mb-6">{teaser.description}</p>
                            <span className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 group-hover:text-blue-600 transition-colors">
                                {teaser.cta} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    </AnimatedPage>
);
