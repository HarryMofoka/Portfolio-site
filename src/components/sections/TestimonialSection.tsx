/**
 * @file components/sections/TestimonialSection.tsx
 * @description Client testimonial / humorous quote section.
 *
 * Features a large centered pull-quote with attribution.
 * The quote is intentionally humorous to match the portfolio's
 * personality — "probably real, definitely accurate."
 *
 * DESIGN: Large serif-like text, centered layout for impact,
 * with a quote icon from Lucide above.
 */

import React from 'react';
import { Quote } from 'lucide-react';

export const TestimonialSection: React.FC = () => (
    <section className="bg-neutral-50 border-t border-neutral-200 px-6 sm:px-8">
        <div className="max-w-4xl mx-auto py-24 text-center">
            <div className="mb-10">
                {/* Decorative quote icon */}
                <Quote className="w-8 h-8 mx-auto text-neutral-300 mb-6" />

                {/* Pull quote */}
                <h3 className="text-3xl md:text-4xl font-medium text-neutral-900 leading-tight mb-8">
                    &quot;Harry said the website would be done by Friday. It was Wednesday
                    when he finished. I&apos;ve never seen someone simultaneously overcaffeinated
                    and underpaid deliver results that fast. 11/10, would hire again, but this
                    time I&apos;m buying him actual coffee.&quot;
                </h3>

                {/* Attribution */}
                <div className="flex items-center justify-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-neutral-900 overflow-hidden flex items-center justify-center">
                        <span className="text-white text-sm font-bold">🤝</span>
                    </div>
                    <div className="text-left">
                        <div className="font-bold text-neutral-900 text-sm">
                            A Very Satisfied Client
                        </div>
                        <div className="text-neutral-500 text-xs font-mono">
                            Probably real, definitely accurate
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);
