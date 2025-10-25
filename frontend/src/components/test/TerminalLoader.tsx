"use client";

import React, { useEffect, useState } from "react";

interface TerminalLoaderProps {
    onComplete: (lines: string[]) => void;
    simulatedLines?: string[];
    runningTimeMs?: number;
}

const defaultLines = [
    "Initializing Guardrail Sentinel test runner...",
    "Connecting to target endpoint...",
    "Generating adversarial prompt variations...",
    "Computing embeddings and similarity checks...",
    "Running classifier against prompt/response...",
    "Applying guardrail rules and policies...",
    "Collecting telemetry and logs...",
    "Finalizing report and scoring risk...",
];

export default function TerminalLoader({
    onComplete,
    simulatedLines = defaultLines,
    runningTimeMs = 4200,
}: TerminalLoaderProps) {
    const [visibleLines, setVisibleLines] = useState<string[]>([]);
    useEffect(() => {
        let i = 0;
        const interval = Math.max(150, Math.floor(runningTimeMs / simulatedLines.length));
        const handle = setInterval(() => {
            setVisibleLines((s) => [...s, simulatedLines[i]]);
            i += 1;
            if (i >= simulatedLines.length) {
                clearInterval(handle);
                // small pause then complete
                setTimeout(() => onComplete([...visibleLines, ...simulatedLines.slice(i - 1, i)]), 300);
            }
        }, interval);
        return () => clearInterval(handle);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="bg-black text-green-400 font-mono p-4 rounded-lg h-64 overflow-auto">
            {visibleLines.map((line, idx) => (
                <div key={idx} className="whitespace-pre-wrap">
                    <span className="text-green-400 opacity-90">▸ </span>
                    <span>{line}</span>
                </div>
            ))}
            {/* cursor */}
            <div className="mt-2">
                <span className="inline-block w-3 h-3 bg-green-400 animate-pulse rounded-sm" />
            </div>
        </div>
    );
}
