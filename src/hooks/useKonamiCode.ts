/**
 * @file hooks/useKonamiCode.ts
 * @description Listens for the classic Konami Code sequence:
 * Up, Up, Down, Down, Left, Right, Left, Right, B, A
 */

import { useEffect, useRef } from 'react';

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
    const sequenceRef = useRef<string[]>([]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            const rolling = [...sequenceRef.current, e.key].slice(-KONAMI_CODE.length);
            const isMatch =
                rolling.length === KONAMI_CODE.length &&
                rolling.every((key, i) => key.toLowerCase() === KONAMI_CODE[i].toLowerCase());

            if (isMatch) {
                sequenceRef.current = [];
                callback();
            } else {
                sequenceRef.current = rolling;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [callback]);
};
