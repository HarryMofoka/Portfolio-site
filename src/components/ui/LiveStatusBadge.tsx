/**
 * @file components/ui/LiveStatusBadge.tsx
 * @description A dynamic badge that changes based on South African time (GMT+2)
 *
 * Logic:
 *   00:00 - 08:00: 💤 Usually sleeping (or debugging a typo)
 *   08:00 - 09:00: ☕ Getting coffee
 *   09:00 - 18:00: 💻 Writing code and breaking things
 *   18:00 - 00:00: ⚡ Running on fumes and caffeine
 */

import React, { useState, useEffect } from 'react';
import { Moon, Coffee, Code2, Zap } from 'lucide-react';

interface StatusState {
    text: string;
    icon: React.ElementType;
    colorClass: string;
}

const getSouthAfricanStatus = (): StatusState => {
    // Get current time in Johannesburg timezone
    const now = new Date();
    const saTimeStr = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Africa/Johannesburg',
        hour: 'numeric',
        hour12: false,
    }).format(now);

    const hour = parseInt(saTimeStr, 10);

    if (hour >= 0 && hour < 8) {
        return {
            text: 'Usually sleeping (or debugging a typo)',
            icon: Moon,
            colorClass: 'bg-indigo-50 text-indigo-700 border-indigo-200'
        };
    }
    if (hour >= 8 && hour < 9) {
        return {
            text: 'Getting coffee, back shortly',
            icon: Coffee,
            colorClass: 'bg-amber-50 text-amber-700 border-amber-200'
        };
    }
    if (hour >= 9 && hour < 18) {
        return {
            text: 'Writing code and breaking things',
            icon: Code2,
            colorClass: 'bg-blue-50 text-blue-700 border-blue-200'
        };
    }
    // 18:00 to 00:00
    return {
        text: 'Running on fumes and caffeine',
        icon: Zap,
        colorClass: 'bg-orange-50 text-orange-700 border-orange-200'
    };
};

export const LiveStatusBadge: React.FC = () => {
    const [status, setStatus] = useState<StatusState>(getSouthAfricanStatus());

    useEffect(() => {
        // Update the status every minute so it changes accurately if the user leaves the tab open
        const interval = setInterval(() => {
            setStatus(getSouthAfricanStatus());
        }, 60000);

        return () => clearInterval(interval);
    }, []);

    const Icon = status.icon;

    return (
        <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono border ${status.colorClass} transition-colors duration-500`}>
            {/* Live pulsing dot */}
            <span className="relative flex h-2 w-2 mr-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-current" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-current" />
            </span>
            <Icon className="w-3 h-3" />
            <span>SA Time: {status.text}</span>
        </span>
    );
};
