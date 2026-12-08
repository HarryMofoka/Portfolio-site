/**
 * @file components/ui/SiteWipe.tsx
 * @description A fake terminal full-screen overlay that simulates deleting the entire site.
 */
import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

const FAKE_DIRECTORIES = [
    '/var/www/harry.dev/src/components/layout/Navbar.tsx',
    '/var/www/harry.dev/src/components/layout/Footer.tsx',
    '/var/www/harry.dev/src/components/ui/Terminal.tsx',
    '/var/www/harry.dev/src/themes/themeDefinitions.ts',
    '/var/www/harry.dev/src/context/ThemeContext.tsx',
    '/var/www/harry.dev/node_modules/react',
    '/var/www/harry.dev/node_modules/three',
    '/var/www/harry.dev/node_modules/framer-motion',
    '/boot/vmlinuz-5.15.0-generic',
    '/etc/passwd',
    '/etc/shadow',
    '/bin/bash',
    '/sys/firmware/efi/efivars',
];

export const SiteWipe: React.FC = () => {
    const { isSiteWiped, setSiteWiped } = useTheme();
    const [logs, setLogs] = useState<string[]>([]);
    const [isFinished, setIsFinished] = useState(false);
    const bottomRef = useRef<HTMLDivElement>(null);

    const handleRestore = () => {
        setLogs([]);
        setIsFinished(false);
        setSiteWiped(false);
    };

    useEffect(() => {
        if (!isSiteWiped) {
            setLogs([]);
            setIsFinished(false);
            return undefined;
        }

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') handleRestore();
        };
        window.addEventListener('keydown', onKeyDown);

        let index = 0;
        let fileIndex = 0;

        // Auto-scroll logic
        const scrollInterval = setInterval(() => {
            bottomRef.current?.scrollIntoView({ behavior: 'auto' });
        }, 50);

        // Generate rapid fake deletion logs
        const logInterval = setInterval(() => {
            if (index < 50) {
                // Generate random hex hashes for fake files
                const hash = Math.random().toString(16).substring(2, 10);
                setLogs((prev) => [...prev, `rm: removing file '/var/www/harry.dev/public/chunk-${hash}.js'`]);
            } else if (fileIndex < FAKE_DIRECTORIES.length) {
                // Delete specific core files
                setLogs((prev) => [...prev, `rm: removing directory '${FAKE_DIRECTORIES[fileIndex]}'`]);
                fileIndex++;
            } else if (index < 120) {
                // Panic mode logs
                const panic = [
                    'kernel panic - not syncing: VFS: Unable to mount root fs on unknown-block(0,0)',
                    'EXT4-fs (sda1): unable to read superblock',
                    'system halted.'
                ];
                const p = panic[index % panic.length];
                if (Math.random() > 0.8) setLogs((prev) => [...prev, p]);
            } else {
                // Finish sequence
                clearInterval(logInterval);
                clearInterval(scrollInterval);
                setTimeout(() => setIsFinished(true), 1500);
            }
            index++;
        }, 35); // Very fast interval

        return () => {
            window.removeEventListener('keydown', onKeyDown);
            clearInterval(logInterval);
            clearInterval(scrollInterval);
        };
    }, [isSiteWiped]);

    if (!isSiteWiped) return null;

    if (isFinished) {
        return (
            <div role="dialog" aria-modal="true" aria-label="System recovery screen" className="fixed inset-0 z-[100] bg-black text-white font-mono flex items-center justify-center pointer-events-auto p-6">
                <div className="text-center space-y-4">
                    <p className="text-red-500 font-bold mb-6">FATAL ERROR</p>
                    <p>System destroyed.</p>
                    <p className="text-neutral-400 text-sm">Just kidding — click below or press Escape to restore.</p>
                    <button
                        type="button"
                        onClick={handleRestore}
                        className="mt-6 px-6 py-2.5 rounded-lg bg-green-500 text-black font-bold text-xs uppercase tracking-widest hover:bg-green-400 transition-colors"
                    >
                        Restore System
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-[100] bg-black text-green-500 font-mono text-xs sm:text-sm p-4 overflow-hidden pointer-events-auto">
            <div className="max-w-4xl w-full h-full overflow-y-auto overflow-x-hidden flex flex-col pt-8">
                {logs.map((log, i) => (
                    <div key={i} className="break-all whitespace-pre-wrap leading-tight font-medium">
                        {log}
                    </div>
                ))}
                <div ref={bottomRef} className="h-4 w-full flex-shrink-0" />
            </div>
        </div>
    );
};
