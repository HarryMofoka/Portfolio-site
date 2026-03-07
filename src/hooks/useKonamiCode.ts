/**
 * @file hooks/useKonamiCode.ts
 * @description Listens for the classic Konami Code sequence.
 * Up, Up, Down, Down, Left, Right, Left, Right, B, A
 */

import { useState, useEffect } from 'react';

const KONAMI_CODE = [
    'ArrowUp',
    'ArrowUp',
    'ArrowDown',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'ArrowLeft',
    'ArrowRight',
    'b',
    'a',
];

export const useKonamiCode = (callback: () => void) => {
    const [sequence, setSequence] = useState<string[]>([]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            setSequence((prev) => {
                const nextSequence = [...prev, e.key];

                // If the sequence matches the end of what we typed so far...
                // Actually, just keep a rolling window of the last 10 keys:
                const rollingSequence = nextSequence.slice(-KONAMI_CODE.length);

                // Convert to lowercase to be safer with B and A
                const isMatch = rollingSequence.every(
                    (key, i) => key.toLowerCase() === KONAMI_CODE[i].toLowerCase()
                );

                if (isMatch) {
                    callback();
                    return []; // Reset after trigger
                }

                return rollingSequence;
            });
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [callback]);
};
