/**
 * @file pages/ServicesPage.tsx
 * @description Services ("Superpowers") page with skill cards and testimonial.
 *
 * Combines service cards with the testimonial for social proof.
 * Includes a "process" section showing Harry's workflow.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Quote, ArrowRight, MessageCircle, Pencil, Code2, Rocket } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ServiceCard } from '../components/ui/ServiceCard';
import { services } from '../data/services';
import { AnimatedPage } from '../components/layout/AnimatedPage';

const PROCESS_STEPS = [
    { icon: MessageCircle, title: 'Discovery', description: "We chat about what you need. I ask annoying questions. You realize you hadn't thought of half this stuff." },
    { icon: Pencil, title: 'Design', description: 'I sketch, wireframe, and prototype until we both go "yes, that\'s it." Usually takes less time than expected.' },
    { icon: Code2, title: 'Build', description: 'This is where the caffeine kicks in. Clean code, real-time updates, and surprisingly few Stack Overflow tabs.' },
    { icon: Rocket, title: 'Launch', description: 'Deploy, test, celebrate. Then I stick around to make sure nothing catches fire at 2 AM.' },
] as const;

export const ServicesPage: React.FC = () => (
    <AnimatedPage>
        {/* ── Page Header ── */}
        <section className="px-6 sm:px-8 py-20 bg-white border-b border-neutral-200">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-neutral-900 mb-4">
                    Superpowers
                </h1>
                <p className="text-lg text-neutral-500 font-mono max-w-2xl">
                    Development, product thinking, and questionable amounts of coffee — assembled into polished digital experiences.
                </p>
            </div>
        </section>

        {/* ── Service Cards ── */}
        <section className="px-6 sm:px-8 py-20 bg-neutral-50 border-b border-neutral-200">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {services.map((service) => (
                        <ServiceCard key={service.id} service={service} />
                    ))}
                </div>
            </div>
        </section>

        {/* ── Process ── */}
        <section className="px-6 sm:px-8 py-20 bg-white border-b border-neutral-200">
            <div className="max-w-6xl mx-auto">
                <SectionHeader label="Process" heading="How I Work" subtitle="Four steps from 'I have an idea' to 'it's live.'" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {PROCESS_STEPS.map((step, i) => (
                        <div key={step.title} className="relative p-6 border border-neutral-200 rounded-2xl bg-white hover:border-neutral-300 transition-colors">
                            <div className="text-xs font-mono text-neutral-400 mb-4">0{i + 1}</div>
                            <div className="w-10 h-10 bg-neutral-100 rounded-lg flex items-center justify-center mb-4">
                                <step.icon className="w-5 h-5 text-neutral-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-neutral-900 mb-2">{step.title}</h3>
                            <p className="text-sm text-neutral-500 font-mono leading-relaxed">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* ── Testimonial ── */}
        <section className="bg-neutral-50 border-b border-neutral-200 px-6 sm:px-8">
            <div className="max-w-4xl mx-auto py-20 text-center">
                <Quote className="w-8 h-8 mx-auto text-neutral-300 mb-6" />
                <h3 className="text-3xl md:text-4xl font-medium text-neutral-900 leading-tight mb-8">
                    &quot;Harry said the website would be done by Friday. It was Wednesday
                    when he finished. I&apos;ve never seen someone simultaneously overcaffeinated
                    and underpaid deliver results that fast. 11/10, would hire again.&quot;
                </h3>
                <div className="flex items-center justify-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-neutral-900 flex items-center justify-center">
                        <span className="text-white text-sm font-bold">🤝</span>
                    </div>
                    <div className="text-left">
                        <div className="font-bold text-neutral-900 text-sm">A Very Satisfied Client</div>
                        <div className="text-neutral-500 text-xs font-mono">Probably real, definitely accurate</div>
                    </div>
                </div>
            </div>
        </section>

        {/* ── CTA ── */}
        <section className="px-6 sm:px-8 py-20 bg-white">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl font-semibold text-neutral-900 mb-4">Need a superpower?</h2>
                <p className="text-neutral-500 font-mono mb-8">Let&apos;s talk about your project.</p>
                <Link
                    to="/contact"
                    className="px-8 py-4 bg-neutral-900 text-white rounded-lg font-medium hover:bg-neutral-800 transition-colors font-mono text-sm inline-flex items-center gap-2"
                >
                    Get in Touch <ArrowRight className="w-4 h-4" />
                </Link>
            </div>
        </section>
    </AnimatedPage>
);
