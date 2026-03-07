/**
 * @file components/sections/ContactSection.tsx
 * @description "Let's Build Something" call-to-action section.
 *
 * A centered layout with:
 *   - Heading + subtitle
 *   - Two CTA buttons: LinkedIn (primary) and Email (secondary)
 *
 * @security Both links include rel="noopener noreferrer" for external URLs.
 * The email link uses mailto: protocol which opens the user's default
 * mail client — no data is sent to any server.
 */

import React from 'react';
import { Linkedin, Mail } from 'lucide-react';

export const ContactSection: React.FC = () => (
    <section id="contact" className="bg-neutral-50 border-t border-neutral-200 px-6 sm:px-8">
        <div className="max-w-4xl mx-auto py-24 text-center">
            <div className="mb-10">
                {/* Section label */}
                <div className="flex items-center gap-3 mb-6 justify-center">
                    <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest font-mono">
                        Get In Touch
                    </span>
                </div>

                {/* Main heading */}
                <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-neutral-900 mb-6">
                    Let&apos;s Build Something
                </h2>

                {/* Subtitle */}
                <p className="text-lg text-neutral-500 font-mono max-w-xl mx-auto mb-10">
                    Got an idea that needs a developer who actually ships? Or just want to
                    debate whether tabs or spaces matter? (It&apos;s tabs. Fight me.)
                </p>

                {/* CTA buttons — stacked on mobile, side-by-side on sm+ */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                        href="https://www.linkedin.com/in/harry-mofoka/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-4 bg-neutral-900 text-white rounded-lg font-medium hover:bg-neutral-800 transition-colors font-mono text-sm inline-flex items-center gap-2 justify-center"
                    >
                        <Linkedin className="w-4 h-4" /> Connect on LinkedIn
                    </a>
                    <a
                        href="mailto:hello@harrymofoka.dev"
                        className="px-8 py-4 border border-neutral-200 text-neutral-900 rounded-lg font-medium hover:bg-white transition-colors font-mono text-sm inline-flex items-center gap-2 justify-center"
                    >
                        <Mail className="w-4 h-4" /> Send an Email
                    </a>
                </div>
            </div>
        </div>
    </section>
);
