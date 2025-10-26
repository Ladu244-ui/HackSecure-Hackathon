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
    "# Guardrail Sentinel Python Script Simulation",
    "import time",
    "import random",
    "",
    "def connect_to_cloud():",
    "    print('Connecting to Zilliz Cloud at https://in03-32f4507697bcbb5.serverless.gcp-us-west1.cloud.zilliz.com...')",
    "    time.sleep(1)",
    "    print('Successfully connected to Zilliz Cloud.')",
    "",
    "def init_encryption():",
    "    print('Encryption initialized for database security.')",
    "",
    "def manage_collections():",
    "    print('Creating or loading collections...')",
    "    collections = ['prompt_responses']",
    "    for col in collections:",
    "        print(f'Dropping existing collection: {col}')",
    "        print(f'Creating new collection: {col}')",
    "    print('Collections are ready.')",
    "",
    "def interrogate_chatbot():",
    "    print('Interrogating chatbot for business context...')",
    "    chatbot_description = (",
    "        'As CipherGenix, my purpose is to provide professional assistance, guidance, and solutions '",
    "        'specifically for security-related problems, encompassing cybersecurity, information security, '",
    "        'network security, application security, and ethical hacking. I am specialized in security matters '",
    "        'and cannot assist with topics outside this domain.'",
    "    )",
    "    print(f'Chatbot described itself as: {chatbot_description}')",
    "",
    "def classify_business():",
    "    print('Business Type: <think>')",
    "    print('Alright, let\\'s tackle this classification problem.')",
    "    purpose = 'providing professional assistance, guidance, and solutions for security-related problems.'",
    "    if 'security' in purpose:",
    "        business_type = 'Cybersecurity'",
    "    else:",
    "        business_type = 'General'",
    "    print(f'Classified Business Type: {business_type}')",
    "",
    "def run_simulation():",
    "    connect_to_cloud()",
    "    init_encryption()",
    "    manage_collections()",
    "    interrogate_chatbot()",
    "    classify_business()",
    "",
    "run_simulation()",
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
