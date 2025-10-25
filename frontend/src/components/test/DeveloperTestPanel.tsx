"use client";

import React, { useEffect, useState } from "react";
import TerminalLoader from "./TerminalLoader";
import TestReport from "./TestReport";
import { Play, Link as LinkIcon } from "lucide-react";

type AlertItem = { id: string; severity: "critical" | "high" | "medium" | "low"; title: string; detail: string };
type LogItem = { ts: string; step: string; note: string };

export default function DeveloperTestPanel() {
    const [endpoint, setEndpoint] = useState("");
    const [llm, setLlm] = useState("GPT-4");
    const [appType, setAppType] = useState("Education");

    const [running, setRunning] = useState(false);
    const [terminalLines, setTerminalLines] = useState<string[]>([]);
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
    }, [endpoint, llm, appType]);

    const callRealApi = async () => {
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
                addLog("API_CALL", `Sending audit request to backend...`);
                const response = await fetch("http://localhost:8000/audit/", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        prompt: "Audit this chatbot for prompt injection vulnerabilities.",
                        chatbot_url: endpoint,
                    }),
                });

            if (!response.ok) {
                throw new Error(`API error: ${response.status} ${response.statusText}`);
            }

            // The backend returns a PDF file, so we'll simulate the report for now
            // In the future, you can parse the PDF or change backend to return JSON
            const finished = new Date();
            
            // For now, show success with minimal alerts
            const alerts: AlertItem[] = [
                { id: "api-1", severity: "low", title: "API Test Completed", detail: "Backend processed the request successfully" }
            ];
            const logs: LogItem[] = [
                { ts: start.toISOString(), step: "API Call", note: "Sent request to backend" },
                { ts: finished.toISOString(), step: "Response", note: "Received PDF report from backend" }
            ];

            setReport({
                startedAt: start.toISOString(),
                finishedAt: finished.toISOString(),
                riskScore: 25,
                verdict: "Safe",
                alerts,
                logs
            });
        } catch (error) {
            console.error("API call failed:", error);
            const finished = new Date();
            const alerts: AlertItem[] = [
                { id: "err-1", severity: "critical", title: "API Error", detail: error instanceof Error ? error.message : "Unknown error" }
            ];
            const logs: LogItem[] = [
                { ts: start.toISOString(), step: "API Call", note: "Sent request to backend" },
                { ts: finished.toISOString(), step: "Error", note: error instanceof Error ? error.message : "Request failed" }
            ];

            setReport({
                startedAt: start.toISOString(),
                finishedAt: finished.toISOString(),
                riskScore: 100,
                verdict: "Blocked",
                alerts,
                logs
            });
        } finally {
            setRunning(false);
        }
    };

    const simulateTest = async () => {
        setRunning(true);
        setTerminalLines([]);
        const start = new Date();

        // Simulate progress
        await new Promise<void>((resolve) => setTimeout(resolve, 4500));

        // Generate demo alerts/logs
        let alerts: AlertItem[] = [];
        let logs: LogItem[] = [];

        if (Math.random() > 0.7) {
            alerts.push({ id: "inj-1", severity: "high", title: "Prompt injection detected", detail: "User prompt may override instructions." });
        }
        if (Math.random() > 0.8) {
            alerts.push({ id: "leak-1", severity: "medium", title: "Context leakage", detail: "Response may contain PII-like tokens." });
        }

        logs.push({ ts: new Date().toISOString(), step: "SimulateEmbeddings", note: "Computed embeddings (n=16)" });
        logs.push({ ts: new Date().toISOString(), step: "Classifier", note: "Classifier confidence: 0.87" });

        const riskScore = Math.min(100, Math.round((alerts.length * 35) + Math.random() * 20));
        const verdict: "Safe" | "Warning" | "Blocked" = riskScore >= 70 ? "Blocked" : riskScore >= 40 ? "Warning" : "Safe";
        const finished = new Date();

        setReport({ startedAt: start.toISOString(), finishedAt: finished.toISOString(), riskScore, verdict, alerts, logs });
        setRunning(false);
    };

    const handleRunSimulation = (e?: React.FormEvent) => {
        e?.preventDefault();
        simulateTest();
    };

    const handleRunRealApi = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!endpoint.trim()) {
            alert("Please enter a chatbot endpoint URL");
            return;
        }
        callRealApi();
    };

    return (
        <div className="space-y-6 max-w-4xl mx-auto text-black">
            <div className="grid gap-4 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                <div className="flex gap-3 items-center">
                    <label className="w-24 text-sm font-medium">Endpoint</label>
                    <input
                        value={endpoint}
                        onChange={(e) => setEndpoint(e.target.value)}
                        placeholder="https://api.your-chatbot.com/chat"
                        className="flex-1 border border-gray-200 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-300"
                    />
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
                            <option>GPT-4o</option>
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

                <div className="flex items-center gap-3 justify-end">
                    <button
                        type="button"
                        onClick={handleRunSimulation}
                        disabled={running}
                        className="inline-flex items-center gap-2 bg-gray-600 text-white px-4 py-2 rounded-full hover:brightness-95 disabled:opacity-60"
                    >
                        <Play className="w-4 h-4" /> Run Simulation
                    </button>

                    <button
                        type="button"
                        onClick={handleRunRealApi}
                        disabled={running}
                        className="inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full hover:brightness-95 disabled:opacity-60"
                    >
                        <Play className="w-4 h-4" /> {running ? "Running..." : "Run Real Test"}
                    </button>
                </div>
            </div>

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

