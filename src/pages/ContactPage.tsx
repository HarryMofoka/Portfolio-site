import React, { useState } from 'react';
import { Linkedin, Mail, Github, MapPin, Coffee } from 'lucide-react';
import { AnimatedPage } from '../components/layout/AnimatedPage';
import { LiveStatusBadge } from '../components/ui/LiveStatusBadge';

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
    { q: 'Do you do freelance work?', a: "Yes! I take on freelance projects that excite me. If your idea makes me say 'ooh,' we're in business." },
    { q: "What's your tech stack?", a: "React, TypeScript, Supabase, Stripe, and whatever else the project needs. I'm stack-flexible." },
    { q: 'Are you available for full-time roles?', a: 'Open to the right opportunity. Must involve interesting problems, good people, and ideally — good coffee.' },
] as const;

const ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT || '').trim();

export const ContactPage: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [honeypot, setHoneypot] = useState('');
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [feedback, setFeedback] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (honeypot) return;

        const trimmedEmail = email.trim();
        if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail) || message.trim().length < 10) {
            setStatus('error');
            setFeedback('Please enter your name, a valid email address, and a message of at least 10 characters.');
            return;
        }

        setStatus('submitting');
        setFeedback('');

        const payload = {
            name: name.trim(),
            email: trimmedEmail,
            message: message.trim(),
            submittedAt: new Date().toISOString(),
        };

        try {
            if (ENDPOINT) {
                const res = await fetch(ENDPOINT, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                });
                if (!res.ok) throw new Error(`Delivery failed (${res.status}).`);
                setStatus('success');
                setFeedback('Message sent! I will get back to you shortly.');
            } else {
                try {
                    const existing = JSON.parse(localStorage.getItem('harry_portfolio_messages') || '[]');
                    localStorage.setItem('harry_portfolio_messages', JSON.stringify([payload, ...existing].slice(0, 20)));
                } catch {
                    // Ignore storage errors
                }
                setStatus('success');
                setFeedback('Message logged locally (configure VITE_CONTACT_ENDPOINT for live email delivery).');
            }
            setName('');
            setEmail('');
            setMessage('');
        } catch (err) {
            setStatus('error');
            setFeedback(err instanceof Error ? err.message : 'Unable to send message right now.');
        }
    };

    return (
        <AnimatedPage>
            <section className="px-6 sm:px-8 py-24 bg-white border-b border-neutral-200">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-neutral-900 mb-6">
                        Let&apos;s Build Something
                    </h1>
                    <p className="text-lg text-neutral-500 font-mono max-w-xl mx-auto mb-4">
                        Got an idea that needs a developer who actually ships? Or just want to
                        debate whether tabs or spaces matter? (It&apos;s tabs. Fight me.)
                    </p>
                    <div className="flex flex-wrap gap-3 justify-center mt-8">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-100 text-neutral-600 text-xs font-mono">
                            <MapPin className="w-3 h-3" aria-hidden="true" /> South Africa
                        </span>
                        <LiveStatusBadge />
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 text-green-700 text-xs font-mono border border-green-200">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                            </span>
                            Available for work
                        </span>
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-100 text-neutral-600 text-xs font-mono">
                            <Coffee className="w-3 h-3" aria-hidden="true" /> Fueled by caffeine
                        </span>
                    </div>
                </div>
            </section>

            {/* Interactive Contact Form */}
            <section className="px-6 sm:px-8 py-20 bg-white border-b border-neutral-200">
                <div className="max-w-2xl mx-auto">
                    <h2 className="text-3xl font-semibold text-neutral-900 mb-3 text-center">Send a Direct Message</h2>
                    <p className="text-sm text-neutral-500 font-mono text-center mb-10">
                        Skip the email client — drop your brief right here.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-8 border border-neutral-200 rounded-2xl bg-neutral-50" noValidate>
                        <input
                            type="text"
                            tabIndex={-1}
                            autoComplete="off"
                            aria-hidden="true"
                            value={honeypot}
                            onChange={(e) => setHoneypot(e.target.value)}
                            className="hidden"
                        />

                        {feedback && (
                            <div
                                id="portfolio-contact-feedback"
                                role={status === 'error' ? 'alert' : 'status'}
                                aria-live="polite"
                                className={`p-3 rounded-xl text-xs font-mono border ${
                                    status === 'error'
                                        ? 'bg-red-50 text-red-700 border-red-200'
                                        : 'bg-green-50 text-green-700 border-green-200'
                                }`}
                            >
                                {feedback}
                            </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="contact-name" className="block text-xs font-mono text-neutral-500 uppercase mb-2">Name</label>
                                <input
                                    id="contact-name"
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    aria-describedby={feedback ? 'portfolio-contact-feedback' : undefined}
                                    placeholder="Your name"
                                    className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-200 text-neutral-900 text-sm focus:outline-none focus:border-neutral-900"
                                />
                            </div>
                            <div>
                                <label htmlFor="contact-email" className="block text-xs font-mono text-neutral-500 uppercase mb-2">Email</label>
                                <input
                                    id="contact-email"
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    aria-describedby={feedback ? 'portfolio-contact-feedback' : undefined}
                                    placeholder="you@domain.com"
                                    className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-200 text-neutral-900 text-sm focus:outline-none focus:border-neutral-900"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="contact-message" className="block text-xs font-mono text-neutral-500 uppercase mb-2">Message</label>
                            <textarea
                                id="contact-message"
                                rows={4}
                                required
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                aria-describedby={feedback ? 'portfolio-contact-feedback' : undefined}
                                placeholder="Tell me about what you are building..."
                                className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-200 text-neutral-900 text-sm focus:outline-none focus:border-neutral-900 resize-none"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'submitting'}
                            className="w-full px-6 py-3.5 rounded-xl bg-neutral-900 text-white font-mono text-sm font-medium hover:bg-neutral-800 disabled:opacity-50 transition-colors"
                        >
                            {status === 'submitting' ? 'Sending...' : 'Send Message'}
                        </button>
                    </form>
                </div>
            </section>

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
                                    <method.icon className="w-5 h-5" aria-hidden="true" />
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
};
