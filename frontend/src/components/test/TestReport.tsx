"use client";

import React, { useRef } from "react";
import { Download } from "lucide-react";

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

interface TestReportProps {
    endpoint: string;
    llm: string;
    appType: string;
    startedAt: string;
    finishedAt: string;
    riskScore: number; // 0-100
    verdict: "Safe" | "Warning" | "Blocked";
    alerts: AlertItem[];
    logs: LogItem[];
}

export default function TestReport({
    endpoint,
    llm,
    appType,
    startedAt,
    finishedAt,
    riskScore,
    verdict,
    alerts,
    logs,
}: TestReportProps) {
    const printableRef = useRef<HTMLDivElement | null>(null);

    const downloadPdf = () => {
        const content = printableRef.current?.innerHTML ?? "";
        const w = window.open("", "_blank", "toolbar=0,location=0,menubar=0");
        if (!w) {
            alert("Popup blocked. Allow popups or use browser print.");
            return;
        }
        w.document.write(`
      <html>
        <head>
          <title>Guardrail Test Report</title>
          <style>
            body { font-family: Arial, Helvetica, sans-serif; color: #111; padding: 24px; }
            h1,h2,h3,h4 { color: #111; margin: 0 0 8px 0; }
            .badge { display:inline-block; padding:6px 10px; border-radius:6px; background:#eee; margin-right:8px; }
            table { width:100%; border-collapse: collapse; margin-top:12px }
            th,td { padding:8px; border:1px solid #ddd; text-align:left; font-size:13px }
          </style>
        </head>
        <body>
          ${content}
          <script>setTimeout(() => { window.print(); }, 200);</script>
        </body>
      </html>
    `);
        w.document.close();
    };

    return (
        <div className="space-y-6">
            {/* Header with Download Button */}
            <div className="flex items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-semibold">Test Summary</h2>
                    <p className="text-sm text-gray-600">
                        Endpoint checked: <span className="font-mono">{endpoint}</span>
                    </p>
                </div>
                <button
                    onClick={downloadPdf}
                    className="inline-flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg hover:bg-gray-200"
                >
                    <Download className="w-4 h-4" /> Download PDF
                </button>
            </div>

            {/* Printable Report */}
            <div
                ref={printableRef}
                className="prose max-w-none bg-white p-6 rounded-lg border border-gray-100"
            >
                <h3>Guardrail Sentinel — Test Report</h3>

                {/* Meta Information */}
                <div className="space-y-1 mb-4">
                    <div>
                        <strong>Endpoint:</strong> {endpoint}
                    </div>
                    <div>
                        <strong>LLM:</strong> {llm} — <strong>App Type:</strong> {appType}
                    </div>
                    <div>
                        <strong>Started:</strong> {startedAt} — <strong>Finished:</strong> {finishedAt}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                        <span className="badge">Risk Score: {riskScore}%</span>
                        <span className="badge">Verdict: {verdict}</span>
                    </div>
                </div>

                {/* Alerts Table */}
                <h4>Alerts</h4>
                {alerts.length === 0 ? (
                    <p className="text-sm text-gray-600">No alerts detected.</p>
                ) : (
                    <table className="w-full">
                        <thead>
                            <tr>
                                <th>Severity</th>
                                <th>Title</th>
                                <th>Detail</th>
                            </tr>
                        </thead>
                        <tbody>
                            {alerts.map((a) => (
                                <tr key={a.id}>
                                    <td>{a.severity}</td>
                                    <td>{a.title}</td>
                                    <td>{a.detail}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}

                {/* Logs Table */}
                <h4 className="mt-4">Operation Logs</h4>
                <table className="w-full">
                    <thead>
                        <tr>
                            <th>Timestamp</th>
                            <th>Step</th>
                            <th>Note</th>
                        </tr>
                    </thead>
                    <tbody>
                        {logs.map((l, i) => (
                            <tr key={i}>
                                <td>{l.ts}</td>
                                <td>{l.step}</td>
                                <td>{l.note}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Notes */}
                <div className="mt-4">
                    <strong>Notes:</strong>
                    <p className="text-sm text-gray-600">
                        This report was generated by Guardrail Sentinel. Use findings to improve guardrail rules,
                        retrain classifiers, or block problematic prompts at the middleware layer.
                    </p>
                </div>
            </div>
        </div>
    );
}
