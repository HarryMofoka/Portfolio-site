/**
 * @file pages/ContactPage.tsx
 * @description Contact page — full-featured CTA with multiple ways to connect.
 *
 * Includes a large heading, contact cards (LinkedIn, Email, GitHub),
 * and a FAQ section with common questions.
 */

import React from 'react';
import { Linkedin, Mail, Github, MapPin, Clock, Coffee } from 'lucide-react';
import { AnimatedPage } from '../components/layout/AnimatedPage';

const CONTACT_METHODS = [
    {
        icon: Linkedin,
        title: 'LinkedIn',
        description: 'Best place to reach me. I actually check my DMs.',
        link: 'https://www.linkedin.com/in/harry-mofoka/',
        linkText: 'Connect with me',
        external: true,
    },
    {
        icon: Mail,
        title: 'Email',
        description: 'For formal stuff. Or memes. I appreciate both.',
        link: 'mailto:hello@harrymofoka.dev',
        linkText: 'Send an email',
        external: false,
    },
    {
        icon: Github,
        title: 'GitHub',
        description: 'Where the code lives. Judge my commit messages.',
        link: 'https://github.com/harrymofoka',
        linkText: 'View repos',
        external: true,
    },
] as const;

const FAQS = [
    { q: "What's your turnaround time?", a: "Depends on the project, but I'm known for delivering early. Ask my clients — they're still in shock." },
    { q: "Do you do freelance work?", a: "Yes! I take on freelance projects that excite me. If your idea makes me say 'ooh,' we're in business." },
    { q: "What's your tech stack?", a: "React, TypeScript, Supabase, Stripe, and whatever else the project needs. I'm stack-flexible." },
    { q: "Are you available for full-time roles?", a: "Open to the right opportunity. Must involve interesting problems, good people, and ideally — good coffee." },
] as const;

export const ContactPage: React.FC = () => (
    <AnimatedPage>
        {/* ── Hero ── */}
        <section className="px-6 sm:px-8 py-24 bg-white border-b border-neutral-200">
            <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-neutral-900 mb-6">
                    Let&apos;s Build Something
                </h1>
                <p className="text-lg text-neutral-500 font-mono max-w-xl mx-auto mb-4">
                    Got an idea that needs a developer who actually ships? Or just want to
                    debate whether tabs or spaces matter? (It&apos;s tabs. Fight me.)
                </p>
                {/* Quick info badges */}
                <div className="flex flex-wrap gap-3 justify-center mt-8">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-100 text-neutral-600 text-xs font-mono">
                        <MapPin className="w-3 h-3" /> South Africa
                    </span>
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-100 text-neutral-600 text-xs font-mono">
                        <Clock className="w-3 h-3" /> GMT+2
                    </span>
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 text-green-700 text-xs font-mono border border-green-200">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                        </span>
                        Available for work
                    </span>
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-100 text-neutral-600 text-xs font-mono">
                        <Coffee className="w-3 h-3" /> Fueled by caffeine
                    </span>
                </div>
            </div>
        </section>

        {/* ── Contact Cards ── */}
        <section className="px-6 sm:px-8 py-20 bg-neutral-50 border-b border-neutral-200">
            <div className="max-w-4xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {CONTACT_METHODS.map((method) => (
                        <a
                            key={method.title}
                            href={method.link}
                            target={method.external ? '_blank' : undefined}
                            rel={method.external ? 'noopener noreferrer' : undefined}
                            className="group block p-6 bg-white border border-neutral-200 rounded-2xl hover:shadow-xl hover:border-neutral-300 transition-all"
                        >
                            <div className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-neutral-900 group-hover:text-white transition-colors">
                                <method.icon className="w-5 h-5" />
                            </div>
                            <h3 className="text-lg font-semibold text-neutral-900 mb-2">{method.title}</h3>
                            <p className="text-sm text-neutral-500 font-mono leading-relaxed mb-4">{method.description}</p>
                            <span className="text-sm font-semibold text-neutral-900 group-hover:text-blue-600 transition-colors">
                                {method.linkText} →
                            </span>
                        </a>
                    ))}
                </div>
            </div>
        </section>

        {/* ── FAQ ── */}
        <section className="px-6 sm:px-8 py-20 bg-white">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-semibold text-neutral-900 mb-12 text-center">
                    Questions People Actually Ask
                </h2>
                <div className="space-y-6">
                    {FAQS.map((faq) => (
                        <div key={faq.q} className="p-6 border border-neutral-200 rounded-2xl">
                            <h3 className="text-lg font-semibold text-neutral-900 mb-2">{faq.q}</h3>
                            <p className="text-sm text-neutral-500 font-mono leading-relaxed">{faq.a}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    </AnimatedPage>
);
