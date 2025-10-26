"use client";

import React, { useEffect, useState } from "react";
import { FileText, Download, Calendar, HardDrive, RefreshCw, AlertCircle } from "lucide-react";

type Report = {
    filename: string;
    size: number;
    created: number;
    download_url: string;
    view_url: string;
};

export default function ReportsList() {
    const [reports, setReports] = useState<Report[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchReports = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch("http://localhost:8000/reports");
            if (!response.ok) throw new Error("Failed to fetch reports");
            const data = await response.json();
            setReports(data.reports || []);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Unknown error");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReports();
    }, []);

    const formatBytes = (bytes: number) => {
        if (bytes === 0) return "0 Bytes";
        const k = 1024;
        const sizes = ["Bytes", "KB", "MB", "GB"];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
    };

    const formatDate = (timestamp: number) => {
        return new Date(timestamp * 1000).toLocaleString();
    };

    if (loading) {
        return (
            <div className="bg-white p-8 rounded-3xl shadow-sm">
                <div className="animate-pulse space-y-5">
                    <div className="h-6 bg-gray-200 rounded w-1/4"></div>
                    <div className="h-16 bg-gray-100 rounded"></div>
                    <div className="h-16 bg-gray-100 rounded"></div>
                    <div className="h-16 bg-gray-100 rounded"></div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-white p-8 rounded-3xl shadow-sm text-center">
                <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />
                <p className="text-gray-800 font-medium">Error loading reports</p>
                <p className="text-sm text-gray-500 mb-4">{error}</p>
                <button
                    onClick={fetchReports}
                    className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-full hover:brightness-95"
                >
                    <RefreshCw className="w-4 h-4" />
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div className="bg-white p-8 rounded-3xl shadow-sm">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-semibold text-gray-900">Generated Reports</h2>
                <button
                    onClick={fetchReports}
                    className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-full hover:bg-gray-200 transition"
                >
                    <RefreshCw className="w-4 h-4" />
                    Refresh
                </button>
            </div>

            {reports.length === 0 ? (
                <div className="text-center py-16">
                    <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-600 font-medium">No reports available</p>
                    <p className="text-sm text-gray-400 mt-1">
                        Run a security test to generate your first report
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {reports.map((report) => (
                        <div
                            key={report.filename}
                            className="flex items-center justify-between bg-gray-50 p-5 rounded-2xl hover:bg-gray-100 transition-all"
                        >
                            <div className="flex items-center gap-4 flex-1">
                                <div className="p-3 bg-gray-200 rounded-xl">
                                    <FileText className="w-5 h-5 text-gray-700" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-medium text-gray-900">{report.filename}</h3>
                                    <div className="flex flex-wrap items-center gap-4 mt-1 text-sm text-gray-500">
                                        <div className="flex items-center gap-1">
                                            <Calendar className="w-4 h-4" />
                                            {formatDate(report.created)}
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <HardDrive className="w-4 h-4" />
                                            {formatBytes(report.size)}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <a
                                    href={`http://localhost:8000${report.view_url}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition"
                                >
                                    <FileText className="w-4 h-4" />
                                    View
                                </a>
                                <a
                                    href={`http://localhost:8000${report.download_url}`}
                                    download={report.filename}
                                    className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-full hover:brightness-95 transition"
                                >
                                    <Download className="w-4 h-4" />
                                    Download
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
