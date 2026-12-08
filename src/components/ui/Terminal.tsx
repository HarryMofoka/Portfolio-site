/**
 * @file components/ui/Terminal.tsx
 * @description Interactive terminal component for the About page.
 *
 * Allows users to type commands and get responses, replacing the empty portrait box.
 * Available commands: help, whoami, skills, contact, clear.
 */

import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';

interface TerminalLine {
    id: number;
    type: 'input' | 'output' | 'error' | 'system';
    content: React.ReactNode;
}

const COMMANDS: Record<string, () => React.ReactNode> = {
    help: () => (
        <div className="space-y-1">
            <p>Available commands:</p>
            <p className="text-blue-400">  whoami   <span className="text-neutral-500">- short bio</span></p>
            <p className="text-blue-400">  skills   <span className="text-neutral-500">- list of technologies</span></p>
            <p className="text-blue-400">  contact  <span className="text-neutral-500">- how to reach me</span></p>
            <p className="text-blue-400">  clear    <span className="text-neutral-500">- clear terminal output</span></p>
        </div>
    ),
    whoami: () => (
        <p>Harry Mofoka. 22yo Builder. Coffee enthusiast. I turn ideas into production code.</p>
    ),
    skills: () => (
        <p>React, TypeScript, Node.js, Supabase, Tailwind CSS, Three.js, Framer Motion.</p>
    ),
    contact: () => (
        <p>Email: hello@harrymofoka.dev<br />LinkedIn: <a href="https://linkedin.com/in/harry-mofoka" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">linkedin.com/in/harry-mofoka</a></p>
    ),
    sudo: () => (
        <p className="text-red-400">Nice try. This incident will be reported.</p>
    )
};

export const Terminal: React.FC = () => {
    const { setSiteWiped } = useTheme();
    const [input, setInput] = useState('');
    const [lines, setLines] = useState<TerminalLine[]>([
        { id: 0, type: 'system', content: 'Welcome to harry.dev terminal.' },
        { id: 1, type: 'system', content: 'Type "help" to see available commands.' }
    ]);
    const endRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Auto-scroll to bottom
    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [lines]);

    const handleCommand = (e: React.FormEvent) => {
        e.preventDefault();
        const cmd = input.trim().toLowerCase();
        if (!cmd) return;

        setInput('');

        // Add user input to log
        const newLines: TerminalLine[] = [
            ...lines,
            { id: Date.now(), type: 'input', content: cmd }
        ];

        if (cmd === 'clear') {
            setLines([]);
            return;
        }

        if (cmd === 'sudo rm -rf /') {
            newLines.push({ id: Date.now() + 1, type: 'system', content: 'Executing command...' });
            setLines(newLines);
            setTimeout(() => {
                setSiteWiped(true);
            }, 800);
            return;
        }

        const handler = COMMANDS[cmd];
        if (handler) {
            newLines.push({ id: Date.now() + 1, type: 'output', content: handler() });
        } else {
            newLines.push({ id: Date.now() + 1, type: 'error', content: `Command not found: ${cmd}` });
        }

        setLines(newLines);
    };

    return (
        <div
            className="w-full h-full min-h-[320px] bg-neutral-950 rounded-2xl p-4 font-mono text-xs overflow-hidden flex flex-col border border-neutral-800 shadow-2xl relative group"
            onClick={() => inputRef.current?.focus()}
        >
            {/* macOS window controls */}
            <div className="flex gap-1.5 mb-4 absolute top-4 left-4 z-10">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80 border border-red-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 border border-yellow-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/80 border border-green-500" />
            </div>

            <div className="flex-1 overflow-y-auto mt-8 space-y-2 scrollbar-hide select-text">
                {lines.map((line) => (
                    <div key={line.id} className="leading-relaxed">
                        {line.type === 'input' && (
                            <div className="flex gap-2 text-neutral-300">
                                <span className="text-green-400 shrink-0">visitor@harry.dev:~$</span>
                                <span>{line.content}</span>
                            </div>
                        )}
                        {line.type === 'output' && (
                            <div className="text-neutral-400 pl-4">{line.content}</div>
                        )}
                        {line.type === 'error' && (
                            <div className="text-red-400 pl-4">{line.content}</div>
                        )}
                        {line.type === 'system' && (
                            <div className="text-neutral-500 italic">{line.content}</div>
                        )}
                    </div>
                ))}

                <form onSubmit={handleCommand} className="flex gap-2 text-neutral-300 mt-2">
                    <span className="text-green-400 shrink-0">visitor@harry.dev:~$</span>
                    <input
                        ref={inputRef}
                        type="text"
                        aria-label="Terminal command input"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        className="flex-1 bg-transparent outline-none border-none text-neutral-300 caret-neutral-300"
                        autoComplete="off"
                        spellCheck={false}
                    />
                </form>
                {/* Scroll anchor */}
                <div ref={endRef} />
            </div>

            {/* Blinking cursor effect (pure CSS hack by having caret-color above, but overall vibe) */}
        </div>
    );
};
