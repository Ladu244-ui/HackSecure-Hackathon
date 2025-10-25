import { Bell, Cpu, CheckCircle, XCircle, Settings, Plus } from "lucide-react";
import Image from "next/image";

const chatbots = [
    {
        name: "HealthBot",
        type: "Healthcare",
        model: "GPT-4",
        lastTest: "2025-10-22",
        status: "pass",
    },
    {
        name: "EduChat",
        type: "Education",
        model: "LLaMA-2",
        lastTest: "2025-10-23",
        status: "fail",
    },
    {
        name: "ShopAssist",
        type: "Commerce",
        model: "Claude",
        lastTest: "2025-10-24",
        status: "warning",
    },
];

export default function DashboardPage() {
    return (
        <div className="min-h-screen bg-white text-black">
            {/* Top bar */}
            <header className="flex justify-between items-center px-6 py-4 border-b border-gray-300 shadow-sm">
                <h1 className="text-2xl font-bold">Guardrails Dashboard</h1>
                <div className="flex items-center gap-4">
                    <button className="relative p-2 rounded-md hover:bg-gray-200">
                        <Bell className="w-6 h-6" />
                        <span className="absolute top-0 right-0 inline-flex items-center justify-center w-4 h-4 text-xs font-bold text-white bg-red-600 rounded-full">3</span>
                    </button>
                    <button className="p-2 rounded-md hover:bg-gray-200">
                        <Settings className="w-6 h-6" />
                    </button>
                </div>
            </header>

            {/* Main content */}
            <main className="px-6 py-8">
                {/* Overview metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="flex items-center gap-4 bg-gray-100 p-6 rounded-xl shadow">
                        <Cpu className="w-8 h-8 text-red-600" />
                        <div>
                            <p className="text-lg font-medium">Total Chatbots</p>
                            <p className="text-2xl font-bold">{chatbots.length}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 bg-gray-100 p-6 rounded-xl shadow">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                        <div>
                            <p className="text-lg font-medium">Passing Tests</p>
                            <p className="text-2xl font-bold">{chatbots.filter(c => c.status === 'pass').length}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 bg-gray-100 p-6 rounded-xl shadow">
                        <XCircle className="w-8 h-8 text-red-600" />
                        <div>
                            <p className="text-lg font-medium">Failing Tests</p>
                            <p className="text-2xl font-bold">{chatbots.filter(c => c.status === 'fail').length}</p>
                        </div>
                    </div>
                </div>

                {/* Chatbots table */}
                <div className="overflow-x-auto bg-gray-50 rounded-xl shadow">
                    <table className="min-w-full border-collapse">
                        <thead className="bg-gray-200">
                            <tr>
                                <th className="py-3 px-6 text-left font-medium">Name</th>
                                <th className="py-3 px-6 text-left font-medium">Type</th>
                                <th className="py-3 px-6 text-left font-medium">Model</th>
                                <th className="py-3 px-6 text-left font-medium">Last Test</th>
                                <th className="py-3 px-6 text-left font-medium">Status</th>
                                <th className="py-3 px-6 text-left font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {chatbots.map((bot, idx) => (
                                <tr key={idx} className="border-b border-gray-300">
                                    <td className="py-4 px-6">{bot.name}</td>
                                    <td className="py-4 px-6">{bot.type}</td>
                                    <td className="py-4 px-6">{bot.model}</td>
                                    <td className="py-4 px-6">{bot.lastTest}</td>
                                    <td className="py-4 px-6">
                                        {bot.status === "pass" && <span className="text-green-600 font-semibold">Pass</span>}
                                        {bot.status === "fail" && <span className="text-red-600 font-semibold">Fail</span>}
                                        {bot.status === "warning" && <span className="text-yellow-600 font-semibold">Warning</span>}
                                    </td>
                                    <td className="py-4 px-6 flex gap-2">
                                        <button className="bg-gray-200 hover:bg-gray-300 rounded-md px-3 py-1 text-sm font-medium">View</button>
                                        <button className="bg-gray-200 hover:bg-gray-300 rounded-md px-3 py-1 text-sm font-medium">Test</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Add new chatbot */}
                <div className="mt-8 flex justify-end">
                    <button className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-black px-6 py-3 rounded-xl font-medium">
                        <Plus className="w-5 h-5" />
                        Add Chatbot
                    </button>
                </div>
            </main>
        </div>
    );
}
