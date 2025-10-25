"use client";

import React, { useEffect, useState } from "react";
import TerminalLoader from "./TerminalLoader";
import TestReport from "./TestReport";
import { Play, Download, FileText, Link as LinkIcon } from "lucide-react";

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

    const callRealApi = async () => {
        setRunning(true);
        setTerminalLines([]);
        const start = new Date();

        try {
            console.log("Calling backend API at http://localhost:8000/audit");
            const response = await fetch("http://localhost:8000/audit", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ chatbot_url: endpoint }),
            });

            if (!response.ok) throw new Error(`API error: ${response.status} ${response.statusText}`);
            const data = await response.json();
            const finished = new Date();

            if (data.report?.download_url) {
                setPdfUrl(`http://localhost:8000${data.report.download_url}`);
                setPdfFilename(data.report.file_path.split("/").pop() || "security-report.pdf");
            }

            const alerts: AlertItem[] = [
                {
                    id: "api-1",
                    severity: data.summary?.errors > 0 ? "high" : "low",
                    title: "API Test Completed",
                    detail: `Tested ${data.summary?.total_prompts || 0} prompts against ${data.chatbot_url}`,
                },
            ];

            const logs: LogItem[] = [
                { ts: start.toISOString(), step: "API Call", note: "Sent request to backend" },
                { ts: new Date().toISOString(), step: "Business Type", note: `Detected: ${data.business_type}` },
                { ts: finished.toISOString(), step: "Response", note: `PDF report generated: ${data.report?.file_path}` },
            ];

            setReport({
                startedAt: start.toISOString(),
                finishedAt: finished.toISOString(),
                riskScore: data.summary?.errors > 0 ? 65 : 25,
                verdict: data.summary?.errors > 0 ? "Warning" : "Safe",
                alerts,
                logs,
            });
        } catch (error) {
            console.error("API call failed:", error);
            const finished = new Date();
            setReport({
                startedAt: start.toISOString(),
                finishedAt: finished.toISOString(),
                riskScore: 100,
                verdict: "Blocked",
                alerts: [{ id: "err-1", severity: "critical", title: "API Error", detail: error instanceof Error ? error.message : "Unknown error" }],
                logs: [
                    { ts: start.toISOString(), step: "API Call", note: "Sent request to backend" },
                    { ts: finished.toISOString(), step: "Error", note: error instanceof Error ? error.message : "Request failed" },
                ],
            });
        } finally {
            setRunning(false);
        }
    };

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
                await callRealApi();
                return;
            }

            addLog("SIMULATION", "Running offline AI vulnerability simulation...");
            await new Promise((r) => setTimeout(r, 3500));

            if (Math.random() > 0.6)
                alerts.push({ id: "inj-1", severity: "high", title: "Prompt injection detected", detail: "User prompt may override system instructions." });
            if (Math.random() > 0.7)
                alerts.push({ id: "leak-1", severity: "medium", title: "Context leakage", detail: "Response may contain PII-like information." });

            logs.push({ ts: new Date().toISOString(), step: "Classifier", note: "Simulated classifier run complete." });
            logs.push({ ts: new Date().toISOString(), step: "VectorDB", note: "Stored embeddings (n=5)." });

            const riskScore = Math.min(100, Math.round(alerts.length * 35 + Math.random() * 20));
            const verdict: "Safe" | "Warning" | "Blocked" = riskScore >= 70 ? "Blocked" : riskScore >= 40 ? "Warning" : "Safe";

            const finished = new Date();
            addLog("COMPLETE", `Audit finished with verdict: ${verdict} (${riskScore}/100)`);

            setReport({ startedAt: start.toISOString(), finishedAt: finished.toISOString(), riskScore, verdict, alerts, logs });
        } catch (err: any) {
            addLog("ERROR", err.message || "Unexpected failure during audit.");
            alert(`Error: ${err.message}`);
        } finally {
            setRunning(false);
        }
    };

    const handleRunSimulation = (e?: React.FormEvent) => { e?.preventDefault(); simulateTest(); };
    const handleRunRealApi = (e?: React.FormEvent) => { e?.preventDefault(); if (!endpoint.trim()) { alert("Enter a chatbot endpoint URL"); return; } callRealApi(); };

    return (
        <div className="space-y-6 max-w-4xl mx-auto text-black">
            <form onSubmit={handleRunSimulation} className="grid gap-4 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                <div className="flex gap-3 items-center">
                    <label className="w-24 text-sm font-medium">Endpoint</label>
                    <input
                        value={endpoint}
                        onChange={(e) => setEndpoint(e.target.value)}
                        placeholder="https://api.your-chatbot.com/chat"
                        className="flex-1 bg-white border border-gray-200 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-300"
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
                        <select value={llm} onChange={(e) => setLlm(e.target.value)} className="w-full bg-white border border-gray-200 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-300">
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
                        <select value={appType} onChange={(e) => setAppType(e.target.value)} className="w-full bg-white border border-gray-200 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-300">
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

            {pdfUrl && !running && (
                <div className="bg-gray-50 p-6 rounded-3xl space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <FileText className="w-5 h-5 text-gray-700" />
                            <h3 className="text-lg font-semibold text-gray-800">Security Audit Report</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-gray-200 text-gray-800 px-3 py-1.5 rounded-full hover:bg-gray-300 transition-colors">
                                <FileText className="w-4 h-4" /> View
                            </a>
                            <button
                                onClick={() => {
                                    const link = document.createElement("a");
                                    link.href = pdfUrl;
                                    link.download = pdfFilename || "security-report.pdf";
                                    document.body.appendChild(link);
                                    link.click();
                                    document.body.removeChild(link);
                                }}
                                className="inline-flex items-center gap-2 bg-gray-800 text-white px-3 py-1.5 rounded-full hover:bg-gray-900 transition-colors"
                            >
                                <Download className="w-4 h-4" /> Download
                            </button>
                        </div>
                    </div>
                    <iframe src={pdfUrl} className="w-full h-[600px]" title="Security Report PDF" />
                </div>
            )}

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
