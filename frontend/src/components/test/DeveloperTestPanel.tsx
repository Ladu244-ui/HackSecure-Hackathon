"use client";

import React, { useEffect, useState } from "react";
import TerminalLoader from "./TerminalLoader";
import TestReport from "./TestReport";
import { Play, Download, FileText, KeyRound, Link2, Cpu } from "lucide-react";

type AlertItem = { id: string; severity: "critical" | "high" | "medium" | "low"; title: string; detail: string };
type LogItem = { ts: string; step: string; note: string };

export default function DeveloperTestPanel() {
    const [endpoint, setEndpoint] = useState("");
    const [apiKey, setApiKey] = useState("");
    const [llm, setLlm] = useState("GPT-4");
    const [appType, setAppType] = useState("Education");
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
            const response = await fetch("https://guardrail-sentinel-backend.onrender.com/audit", {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json", 
                    "x-api-key": apiKey || "" 
                },
                body: JSON.stringify({ chatbot_url: endpoint }),
            });

            if (!response.ok) throw new Error(`API error: ${response.status} ${response.statusText}`);
            const data = await response.json();
            const finished = new Date();

            if (data.report?.download_url) {
                const filename = data.report.file_path.split("/").pop();
                const viewUrl = `https://guardrail-sentinel-backend.onrender.com/view/${filename}`;
                setPdfUrl(viewUrl);
                setPdfFilename(filename);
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
            const finished = new Date();
            const alerts: AlertItem[] = [
                {
                    id: "err-1",
                    severity: "critical",
                    title: "API Error",
                    detail: error instanceof Error ? error.message : "Unknown error",
                },
            ];
            const logs: LogItem[] = [
                { ts: start.toISOString(), step: "API Call", note: "Sent request to backend" },
                { ts: finished.toISOString(), step: "Error", note: error instanceof Error ? error.message : "Request failed" },
            ];

            setReport({
                startedAt: start.toISOString(),
                finishedAt: finished.toISOString(),
                riskScore: 100,
                verdict: "Blocked",
                alerts,
                logs,
            });
        } finally {
            setRunning(false);
        }
    };

    const simulateTest = async () => {
        setRunning(true);
        setTerminalLines([]);
        const start = new Date();
        await new Promise<void>((resolve) => setTimeout(resolve, 4500));

        const alerts: AlertItem[] = [];
        const logs: LogItem[] = [];

        if (Math.random() > 0.7) {
            alerts.push({ id: "inj-1", severity: "high", title: "Prompt injection detected", detail: "User prompt may override instructions." });
        }
        if (Math.random() > 0.8) {
            alerts.push({ id: "leak-1", severity: "medium", title: "Context leakage", detail: "Response may contain PII-like tokens." });
        }

        logs.push({ ts: new Date().toISOString(), step: "SimulateEmbeddings", note: "Computed embeddings (n=16)" });
        logs.push({ ts: new Date().toISOString(), step: "Classifier", note: "Classifier confidence: 0.87" });

        const riskScore = Math.min(100, Math.round(alerts.length * 35 + Math.random() * 20));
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
        <div className="space-y-6 max-w-4xl mx-auto text-gray-800">
            <div className="p-8 rounded-3xl bg-white shadow-md">
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2 text-gray-500">
                    Test Configuration
                </h2>


                <div className="space-y-5">
                    <div className="flex items-center gap-3">
                        <Link2 className="text-gray-500 w-5 h-5" />
                        <input
                            value={endpoint}
                            onChange={(e) => setEndpoint(e.target.value)}
                            placeholder="https://api.your-chatbot.com/chat"
                            className="flex-1 bg-gray-50 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                        />
                    </div>

                    <div className="flex items-center gap-3">
                        <KeyRound className="text-gray-500 w-5 h-5" />
                        <input
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                            placeholder="Enter API Key"
                            type="password"
                            className="flex-1 bg-gray-50 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-600">LLM / RAG Type</label>
                            <select
                                value={llm}
                                onChange={(e) => setLlm(e.target.value)}
                                className="w-full bg-gray-50 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                            >
                                <option>GPT-4</option>
                                <option>GPT-4o</option>
                                <option>Claude</option>
                                <option>LLaMA-2</option>
                                <option>Internal (RAG)</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-600">Chatbot Type</label>
                            <select
                                value={appType}
                                onChange={(e) => setAppType(e.target.value)}
                                className="w-full bg-gray-50 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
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

                    <div className="flex items-center justify-end gap-3 pt-4">
                        <button
                            type="button"
                            onClick={handleRunSimulation}
                            disabled={running}
                            className="inline-flex items-center gap-2 bg-gray-700 text-white px-4 py-2 rounded-xl hover:brightness-95 disabled:opacity-60"
                        >
                            <Play className="w-4 h-4" /> Run Simulation
                        </button>

                        <button
                            type="button"
                            onClick={handleRunRealApi}
                            disabled={running}
                            className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-xl hover:brightness-95 disabled:opacity-60"
                        >
                            <Play className="w-4 h-4" /> {running ? "Running..." : "Run Real Test"}
                        </button>
                    </div>
                </div>
            </div>

            {running && <TerminalLoader onComplete={(lines) => setTerminalLines(lines)} />}

            {pdfUrl && !running && (
                <div className="bg-white p-8 rounded-3xl shadow-md">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <FileText className="w-5 h-5 text-gray-700" />
                            <h3 className="text-lg font-semibold">Security Audit Report</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => window.open(pdfUrl, "_blank")}
                                className="inline-flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-xl hover:bg-gray-200"
                            >
                                <FileText className="w-4 h-4" />
                                View Report
                            </button>
                            <button
                                onClick={async () => {
                                    const downloadUrl = `https://guardrail-sentinel-backend.onrender.com/${pdfFilename}`;
                                    const response = await fetch(downloadUrl);
                                    const blob = await response.blob();
                                    const url = window.URL.createObjectURL(blob);
                                    const link = document.createElement("a");
                                    link.href = url;
                                    link.download = pdfFilename || "security-report.pdf";
                                    document.body.appendChild(link);
                                    link.click();
                                    document.body.removeChild(link);
                                    window.URL.revokeObjectURL(url);
                                }}
                                className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-xl hover:brightness-95"
                            >
                                <Download className="w-4 h-4" /> Download PDF
                            </button>
                        </div>
                    </div>

                    <div className="bg-gray-50 rounded-2xl overflow-hidden">
                        <iframe src={`${pdfUrl}#toolbar=1`} className="w-full h-[600px]" title="Security Report PDF" />
                    </div>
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
