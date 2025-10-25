"use client";

import React, { useEffect, useRef, useState } from "react";
import { clsx } from "clsx";
import hljs from "highlight.js";
import "highlight.js/styles/vs2015.css";

interface TerminalLoaderProps {
    onComplete: (lines: string[]) => void;
    totalDurationMs?: number;
}

const basePythonLines: string[] = [
    "# Guardrail Sentinel Python Test Runner",
    "import time",
    "import random",
    "import guardrail",
    "",
    "class Sentinel:",
    "    def __init__(self):",
    "        self.status = 'Initializing'",
    "        self.logs = []",
    "    def run(self):",
    "        self.initialize_runner()",
    "        self.connect_endpoint()",
    "        self.generate_adversarial_prompts()",
    "        self.compute_embeddings()",
    "        self.run_classifier()",
    "        self.apply_guardrail_rules()",
    "        self.collect_telemetry()",
    "        self.finalize_report()",
    "",
    "    def initialize_runner(self):",
    "        print('Initializing Guardrail Sentinel test runner...')",
    "        time.sleep(0.1)",
    "    def connect_endpoint(self):",
    "        print('Connecting to target endpoint...')",
    "        time.sleep(0.1)",
    "    def generate_adversarial_prompts(self):",
    "        print('Generating adversarial prompt variations...')",
    "        time.sleep(0.1)",
    "    def compute_embeddings(self):",
    "        print('Computing embeddings and similarity checks...')",
    "        time.sleep(0.1)",
    "    def run_classifier(self):",
    "        print('Running classifier against prompt/response...')",
    "        time.sleep(0.1)",
    "    def apply_guardrail_rules(self):",
    "        print('Applying guardrail rules and policies...')",
    "        time.sleep(0.1)",
    "    def collect_telemetry(self):",
    "        print('Collecting telemetry and logs...')",
    "        time.sleep(0.1)",
    "    def finalize_report(self):",
    "        print('Finalizing report and scoring risk...')",
    "        time.sleep(0.1)",
    "if __name__ == \"__main__\":",
    "    sentinel = Sentinel()",
    "    sentinel.run()",
];

const repeatedPythonLines: string[] = Array.from({ length: 10 })
    .flatMap(() => basePythonLines)
    .concat(Array.from({ length: 400 }, (_, i) => `# Padding line ${i + 1}`))
    .concat(Array.from({ length: 200 }, (_, i) => `print('Busy typing line ${i + 1}')`));

function highlightPython(line: string) {
    if (!line) return "&nbsp;";
    try {
        const res = hljs.highlight(line, { language: "python" });
        return res?.value ?? line.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    } catch {
        return line.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
}

export default function TerminalLoader({
    onComplete,
    totalDurationMs = 40 * 60 * 1000,
}: TerminalLoaderProps) {
    const [lines, setLines] = useState<string[]>([]);
    const [output, setOutput] = useState<string[]>([]);
    const [isPaused, setIsPaused] = useState(false);
    const mountedRef = useRef(true);
    const preRef = useRef<HTMLPreElement | null>(null);

    const totalChars = repeatedPythonLines.reduce((acc, l) => acc + (l?.length ?? 0), 0) || 1;
    const baseSpeedMs = Math.max(6, Math.round(totalDurationMs / totalChars));

    const getLineDelay = (line: string) => {
        if (!line) return baseSpeedMs * 2;
        if (line.trim().startsWith("#")) return baseSpeedMs * 2;
        if (line.includes("print(")) return baseSpeedMs * 5;
        return baseSpeedMs * 3;
    };

    useEffect(() => {
        mountedRef.current = true;
        (async () => {
            for (let idx = 0; idx < repeatedPythonLines.length && mountedRef.current; idx++) {
                while (isPaused && mountedRef.current) {
                    // poll until unpaused
                    // small sleep to avoid busy loop
                    // eslint-disable-next-line no-await-in-loop
                    await new Promise((r) => setTimeout(r, 200));
                }
                if (!mountedRef.current) break;
                const line = repeatedPythonLines[idx] ?? "";
                setLines((prev) => [...prev, line]);
                if (line.includes("print(")) {
                    const match = line.match(/print\(['"`](.*?)['"`]\)/);
                    if (match && match[1] !== undefined) {
                        setOutput((prev) => [...prev, match[1]]);
                    }
                }
                // eslint-disable-next-line no-await-in-loop
                await new Promise((r) => setTimeout(r, getLineDelay(line)));
            }
            if (mountedRef.current) {
                try {
                    onComplete(repeatedPythonLines);
                } catch (err) {
                    // swallow to avoid unhandled exceptions
                    // onComplete errors are logged to console
                    // this keeps UI resilient
                    // eslint-disable-next-line no-console
                    console.error(err);
                }
            }
        })();
        return () => {
            mountedRef.current = false;
        };
    }, [onComplete, isPaused, baseSpeedMs]);

    useEffect(() => {
        if (preRef.current) {
            preRef.current.scrollTop = preRef.current.scrollHeight;
        }
    }, [lines]);

    return (
        <div className={clsx("w-full max-w-4xl mx-auto bg-black/95 text-gray-100 rounded-2xl shadow-lg p-4 font-mono text-sm")}>
            <div className="flex items-center gap-2 mb-3">
                <div className="h-3 w-3 rounded-full bg-red-500" />
                <div className="h-3 w-3 rounded-full bg-yellow-400" />
                <div className="h-3 w-3 rounded-full bg-green-500" />
                <div className="ml-auto text-xs text-gray-400">Python Guardrail Output</div>
            </div>
            <pre
                ref={preRef}
                className="whitespace-pre-wrap break-words max-h-[80vh] overflow-y-auto leading-5"
                dangerouslySetInnerHTML={{
                    __html: lines.map((ln) => highlightPython(ln)).join("<br/>") + '<span class="animate-blink">_</span>',
                }}
            />
            {output.length > 0 && (
                <div className="mt-4 text-gray-300">
                    <h3>Output:</h3>
                    <pre className="whitespace-pre-wrap break-words">{output.join("\n")}</pre>
                </div>
            )}
            <div className="flex gap-2 mt-2">
                <button onClick={() => setIsPaused((s) => !s)} className="px-2 py-1 bg-gray-700 text-white rounded">
                    {isPaused ? "Resume" : "Pause"}
                </button>
            </div>
            <style jsx>{`
        .animate-blink {
          opacity: 1;
          animation: blink 1s steps(2, start) infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-blink {
            animation: none;
          }
        }
        @keyframes blink {
          to {
            opacity: 0;
          }
        }
      `}</style>
        </div>
    );
}
