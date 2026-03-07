/**
 * @file data/philosophy.ts
 * @description Philosophy / "How I Think" card data.
 *
 * These cards communicate Harry's values and approach.
 * Keep descriptions concise and personality-rich — they're
 * meant to be conversational, not corporate.
 */

import type { PhilosophyItem } from '../types';

export const philosophyItems: PhilosophyItem[] = [
    {
        id: 'build-first',
        title: 'Build First, Theorize Later',
        description:
            'I learn by shipping, not by watching 12-hour tutorial series. If it ' +
            "compiles and the users are happy, we celebrate. If it doesn't, we " +
            'console.log() until it does.',
        icon: 'Hammer',
    },
    {
        id: 'products-over-projects',
        title: 'Products > Projects',
        description:
            "I don't just write code — I think about who's using it, how to " +
            'package it, and whether someone would actually pay for it. ' +
            'Engineering meets business brain.',
        icon: 'Lightbulb',
    },
    {
        id: 'build-in-public',
        title: 'Build in Public',
        description:
            'I share my work on LinkedIn — the wins, the bugs, and the "why does ' +
            'this only break in production?" moments. Thousands of followers seem ' +
            'to enjoy the chaos.',
        icon: 'Share2',
    },
];
