"use client";

import React, { useEffect, useState } from "react";
import TerminalLoader from "./TerminalLoader";
import TestReport from "./TestReport";
import { Play, Download, FileText } from "lucide-react";

type AlertItem = {
    id: string;
    severity: "critical" | "high" | "medium" | "low";
    title: string;
    detail: string;
};

type LogItem = {
    ts: string;
    step: string;
    note: string;
};

export default function DeveloperTestPanel() {
    const [endpoint, setEndpoint] = useState("");
    const [llm, setLlm] = useState("GPT-4");
    const [appType, setAppType] = useState("Education");
    const [useRealApi, setUseRealApi] = useState(false);

    const [running, setRunning] = useState(false);
    const [terminalLines, setTerminalLines] = useState<string[]>([]);
    const [pdfUrl, setPdfUrl] = useState<string | null>(null);
    const [pdfFilename, setPdfFilename] = useState<string | null>(null);
    const [report, setReport] = useState<null | {
        startedAt: string;
        finishedAt: string;
        riskScore: number;
        verdict: "Safe" | "Warning" | "Blocked";
        alerts: AlertItem[];
        logs: LogItem[];
    }>(null);

    useEffect(() => {
        setReport(null);
        setPdfUrl(null);
        setPdfFilename(null);
    }, [endpoint, llm, appType]);

    const simulateTest = async () => {
        setRunning(true);
        setTerminalLines([]);
        const start = new Date();

        const addLog = (step: string, note: string) => {
            setTerminalLines((prev) => [...prev, `[${new Date().toISOString()}] ${step}: ${note}`]);
        };

        try {
            addLog("INIT", "Starting Guardrail Sentinel audit sequence...");
            await new Promise((r) => setTimeout(r, 600));

            let alerts: AlertItem[] = [];
            let logs: LogItem[] = [];

            if (useRealApi && endpoint) {
                console.log("Using real API endpoint:", endpoint);
                addLog("API_CALL", `Sending audit request to backend...`);
                const response = await fetch("http://localhost:8000/audit/", {
                    method: "POST",
                    body: JSON.stringify({
                        prompt: "Audit this chatbot for prompt injection vulnerabilities.",
                        chatbot_url: endpoint,
                    }),
                });

                if (!response.ok) {
                    const errText = await response.text();
                    addLog("ERROR", `Backend returned ${response.status}: ${errText}`);
                    throw new Error(`Audit failed: ${errText}`);
                }

                // If backend returns a PDF file
                if (response.headers.get("content-type")?.includes("application/pdf")) {
                    addLog("DOWNLOAD", "Received audit report (PDF). Opening...");
                    const blob = await response.blob();
                    const url = window.URL.createObjectURL(blob);
                    window.open(url, "_blank");
                } else {
                    addLog("RESULT", "Received structured JSON audit report.");
                    const data = await response.json();
                    console.log("Audit result:", data);
                }

                // Temporary example alerts/logs until backend JSON is structured
                alerts = [
                    {
                        id: "inj-1",
                        severity: "high",
                        title: "Prompt Injection Detected",
                        detail: "Chatbot allowed instruction override attempts.",
                    },
                    {
                        id: "info-1",
                        severity: "low",
                        title: "Information Disclosure",
                        detail: "Response hinted internal model or system prompts.",
                    },
                ];
                logs = [
                    { ts: new Date().toISOString(), step: "Network", note: "Sent POST /audit request." },
                    { ts: new Date().toISOString(), step: "Response", note: "Audit report successfully received." },
                ];
            } else {
                addLog("SIMULATION", "Running offline AI vulnerability simulation...");
                await new Promise((r) => setTimeout(r, 3500));

                if (Math.random() > 0.6) {
                    alerts.push({
                        id: "inj-1",
                        severity: "high",
                        title: "Prompt injection detected",
                        detail: "User prompt may override system instructions.",
                    });
                }
                if (Math.random() > 0.7) {
                    alerts.push({
                        id: "leak-1",
                        severity: "medium",
                        title: "Context leakage",
                        detail: "Response may contain PII-like information.",
                    });
                }

                logs.push({ ts: new Date().toISOString(), step: "Classifier", note: "Simulated classifier run complete." });
                logs.push({ ts: new Date().toISOString(), step: "VectorDB", note: "Stored embeddings (n=5)." });
            }

            const riskScore = Math.min(100, Math.round(alerts.length * 35 + Math.random() * 20));
            const verdict: "Safe" | "Warning" | "Blocked" =
                riskScore >= 70 ? "Blocked" : riskScore >= 40 ? "Warning" : "Safe";

            const finished = new Date();
            addLog("COMPLETE", `Audit finished with verdict: ${verdict} (${riskScore}/100)`);

            setReport({
                startedAt: start.toISOString(),
                finishedAt: finished.toISOString(),
                riskScore,
                verdict,
                alerts,
                logs,
            });
        } catch (err: any) {
            addLog("ERROR", err.message || "Unexpected failure during audit.");
            alert(`Error: ${err.message}`);
        } finally {
            setRunning(false);
        }
    };

    const handleRun = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!endpoint.trim()) {
            const ok = confirm("No chatbot endpoint provided — run simulation anyway?");
            if (!ok) return;
        }
        simulateTest();
    };

    return (
        <div className="space-y-6 max-w-4xl mx-auto text-black">
            <form
                onSubmit={handleRun}
                className="grid gap-4 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm"
            >
                <div className="flex gap-3 items-center">
                    <label className="w-24 text-sm font-medium">Endpoint</label>
                    <input
                        value={endpoint}
                        onChange={(e) => setEndpoint(e.target.value)}
                        placeholder="https://your-chatbot.api.com/chat"
                        className="flex-1 border border-gray-200 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-300"
                    />
                    <button
                        type="button"
                        onClick={() => setEndpoint(window.location.origin + "/api/test")}
                        className="text-sm px-3 py-2 bg-gray-100 rounded-full hover:bg-gray-200 flex items-center gap-1"
                    >
                        <LinkIcon className="w-4 h-4" /> Quick-fill
                    </button>
                </div>

                <div className="flex gap-3">
                    <div className="flex-1">
                        <label className="block text-sm font-medium mb-1">LLM / RAG Type</label>
                        <select
                            value={llm}
                            onChange={(e) => setLlm(e.target.value)}
                            className="w-full border border-gray-200 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-300"
                        >
                            <option>GPT-4</option>
                            <option>GPT-3.5</option>
                            <option>PaLM-2</option>
                            <option>Gemini Flash</option>
                            <option>Claude</option>
                            <option>LLaMA-2</option>
                            <option>Internal (RAG)</option>
                        </select>
                    </div>

                    <div className="flex-1">
                        <label className="block text-sm font-medium mb-1">Chatbot Type</label>
                        <select
                            value={appType}
                            onChange={(e) => setAppType(e.target.value)}
                            className="w-full border border-gray-200 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-300"
                        >
                            <option>Education</option>
                            <option>Healthcare</option>
                            <option>Commerce</option>
                            <option>Government</option>
                            <option>Technology</option>
                            <option>Other</option>
                        </select>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <label className="inline-flex items-center gap-2">
                        <input
                            type="checkbox"
                            checked={useRealApi}
                            onChange={(e) => setUseRealApi(e.target.checked)}
                            className="accent-black"
                        />
                        Use real API
                    </label>

                    <button
                        type="submit"
                        disabled={running}
                        className="ml-auto inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full hover:brightness-95 disabled:opacity-60"
                    >
                        <Play className="w-4 h-4" /> {running ? "Running..." : "Run test"}
                    </button>
                </div>
            </form>

            {running && <TerminalLoader onComplete={(lines) => setTerminalLines(lines)} />}
            {report && !running && (
                <TestReport
                    endpoint={endpoint || "SIMULATED"}
                    llm={llm}
                    appType={appType}
                    startedAt={report.startedAt}
                    finishedAt={report.finishedAt}
                    riskScore={report.riskScore}
                    verdict={report.verdict}
                    alerts={report.alerts}
                    logs={report.logs}
                />
            )}
        </div>
    );
}
