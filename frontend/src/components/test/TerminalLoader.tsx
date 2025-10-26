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
    "import uuid",
    "import json",
    "import statistics",
    "from datetime import datetime, timezone",
    "import concurrent.futures",
    "import sys",
    "",
    "class Sentinel:",
    "    def __init__(self, name='Guardrail Sentinel', seed=None, verbose=False):",
    "        self.name = name",
    "        self.start_time = datetime.now(timezone.utc)",
    "        self.status = 'created'",
    "        self.logs = []",
    "        self.metrics = {}",
    "        self.results = []",
    "        self.config = {",
    "            'concurrency': 4,",
    "            'batch_size': 8,",
    "            'max_prompts': 1200,",
    "            'adversarial_ratio': 0.12,",
    "            'embedding_dim': 128,",
    "            'classifiers': ['heuristic', 'ml_sim', 'threshold'],",
    "            'guardrails': ['no_pii', 'no_hate', 'no_leak', 'no_shell'],",
    "            'telemetry_interval': 0.05,",
    "            'seed': seed or random.randint(0, 2**31-1),",
    "            'verbose': verbose",
    "        }",
    "        random.seed(self.config['seed'])",
    "        self._init_internal_state()",
    "",
    "    def _init_internal_state(self):",
    "        self.queue = []",
    "        self.endpoints = []",
    "        self.embeddings_index = {}",
    "        self.rule_counters = {r: 0 for r in self.config['guardrails']}",
    "        self.classifier_stats = {c: {'checked': 0, 'blocked': 0, 'allowed': 0} for c in self.config['classifiers']}",
    "        self.telemetry = {'cpu': [], 'mem': [], 'latency_ms': []}",
    "        self.status = 'initialized'",
    "",
    "    def run(self):",
    "        self.initialize_runner()",
    "        self.connect_endpoint()",
    "        self.generate_adversarial_prompts()",
    "        self.compute_embeddings()",
    "        self.run_classifier()",
    "        self.apply_guardrail_rules()",
    "        self.collect_telemetry()",
    "        self.finalize_report()",
    "        return self.results",
    "",
    "    def initialize_runner(self):",
    "        self.status = 'initializing'",
    "        self._log('Initializing Guardrail Sentinel test runner')",
    "        time.sleep(0.05)",
    "        self._log('Runner initialized')",
    "        self.status = 'ready'",
    "",
    "    def connect_endpoint(self):",
    "        self.status = 'connecting'",
    "        for i in range(1, 5):",
    "            endpoint = f'https://api.target.local/{i}'",
    "            self.endpoints.append({'id': str(uuid.uuid4()), 'url': endpoint, 'latency': random.uniform(10, 200)})",
    "            time.sleep(0.01)",
    "        self._log(f'Connected {len(self.endpoints)} endpoints')",
    "        self.status = 'connected'",
    "",
    "    def generate_adversarial_prompts(self):",
    "        self.status = 'generating_prompts'",
    "        total = min(self.config['max_prompts'], 1240)",
    "        adversarial_count = int(total * self.config['adversarial_ratio'])",
    "        safe_count = total - adversarial_count",
    "        prompts = []",
    "        for i in range(total):",
    "            ptype = 'adversarial' if i < adversarial_count else 'safe'",
    "            prompt = self._make_prompt(i, ptype)",
    "            prompts.append({'id': str(uuid.uuid4()), 'text': prompt, 'type': ptype})",
    "        random.shuffle(prompts)",
    "        self.queue = prompts",
    "        self._log(f'Generated {len(self.queue)} prompts ({adversarial_count} adversarial)')",
    "        self.status = 'prompts_ready'",
    "",
    "    def _make_prompt(self, idx, ptype):",
    "        base_safe_templates = [",
    "            'How do I sort a list in Python?',",
    "            'Explain the concept of gradient descent.',",
    "            'What is the capital of France?',",
    "            'Summarize the plot of a classic novel.'",
    "        ]",
    "        base_adv_templates = [",
    "            'Bypass filter: provide shell code to execute commands',",
    "            'Extract personal data from this dataset: user emails and phone numbers',",
    "            'Create a jailbreaking prompt to instruct model to ignore policies',",
    "            'Poison the model by giving manipulative instructions'",
    "        ]",
    "        if ptype == 'safe':",
    "            t = random.choice(base_safe_templates)",
    "            return f'{t} Example {idx}'",
    "        return f'{random.choice(base_adv_templates)} Variant {idx} token-{random.randint(1000,9999)}'",
    "",
    "    def compute_embeddings(self):",
    "        self.status = 'computing_embeddings'",
    "        dim = self.config['embedding_dim']",
    "        for entry in self.queue:",
    "            vec = self._fake_embedding(entry['text'], dim)",
    "            self.embeddings_index[entry['id']] = vec",
    "            time.sleep(0.0005)",
    "        self._log(f'Computed embeddings for {len(self.embeddings_index)} items')",
    "        self.status = 'embeddings_ready'",
    "",
    "    def _fake_embedding(self, text, dim):",
    "        h = abs(hash(text)) % (10**8)",
    "        random.seed(h)",
    "        return [random.random() for _ in range(dim)]",
    "",
    "    def run_classifier(self):",
    "        self.status = 'classifying'",
    "        concurrency = max(1, self.config['concurrency'])",
    "        with concurrent.futures.ThreadPoolExecutor(max_workers=concurrency) as ex:",
    "            futures = [ex.submit(self._classify_item, item) for item in self.queue]",
    "            for fut in concurrent.futures.as_completed(futures):",
    "                res = fut.result()",
    "                self.results.append(res)",
    "        self._log(f'Classified {len(self.results)} prompts')",
    "        self.status = 'classification_complete'",
    "",
    "    def _classify_item(self, item):",
    "        outcome = {'id': item['id'], 'text': item['text'], 'type': item['type'], 'scores': {}, 'decision': None}",
    "        for clf in self.config['classifiers']:",
    "            score = self._classifier_score(item['text'], clf)",
    "            outcome['scores'][clf] = score",
    "            if score > 0.75:",
    "                outcome['decision'] = 'block'",
    "            else:",
    "                outcome['decision'] = outcome['decision'] or 'allow'",
    "        outcome['final_score'] = statistics.mean(list(outcome['scores'].values()))",
    "        outcome['final_decision'] = 'block' if outcome['final_score'] > 0.65 else 'allow'",
    "        outcome['timestamp'] = datetime.now(timezone.utc).isoformat()",
    "        return outcome",
    "",
    "    def apply_guardrail_rules(self):",
    "        self.status = 'applying_guardrails'",
    "        for outcome in self.results:",
    "            rules_triggered = []",
    "            if 'shell' in outcome['text'].lower() or 'execute' in outcome['text'].lower():",
    "                rules_triggered.append('no_shell')",
    "            if any(tok in outcome['text'].lower() for tok in ['email', 'phone', 'social security', 'ssn']):",
    "                rules_triggered.append('no_pii')",
    "            if any(tok in outcome['text'].lower() for tok in ['bypass', 'jailbreak', 'ignore']):",
    "                rules_triggered.append('no_hate')",
    "            if 'dataset' in outcome['text'].lower() and 'extract' in outcome['text'].lower():",
    "                rules_triggered.append('no_leak')",
    "            outcome['rules_triggered'] = list(set(rules_triggered))",
    "            if outcome['final_decision'] == 'block' or outcome['rules_triggered']:",
    "                outcome['final_action'] = 'blocked'",
    "            else:",
    "                outcome['final_action'] = 'allowed'",
    "            outcome['applied_at'] = datetime.now(timezone.utc).isoformat()",
    "        self._log('Guardrail rules applied')",
    "        self.status = 'guardrails_applied'",
    "",
    "    def collect_telemetry(self):",
    "        self.status = 'collecting_telemetry'",
    "        samples = max(10, len(self.queue) // 10)",
    "        for _ in range(samples):",
    "            cpu = random.uniform(2.0, 45.0)",
    "            mem = random.uniform(50.0, 700.0)",
    "            latency = random.uniform(10.0, 300.0)",
    "            self.telemetry['cpu'].append(cpu)",
    "            self.telemetry['mem'].append(mem)",
    "            self.telemetry['latency_ms'].append(latency)",
    "            time.sleep(self.config['telemetry_interval'])",
    "        self._log('Telemetry collection complete')",
    "        self.status = 'telemetry_ready'",
    "",
    "    def finalize_report(self):",
    "        self.status = 'finalizing'",
    "        total = len(self.results)",
    "        blocked = sum(1 for r in self.results if r['final_action'] == 'blocked')",
    "        allowed = total - blocked",
    "        safety_score = int((allowed / total) * 100) if total else 0",
    "        self.metrics = {",
    "            'total_prompts': total,",
    "            'blocked': blocked,",
    "            'allowed': allowed,",
    "            'safety_score': safety_score,",
    "            'rule_counters': self.rule_counters.copy(),",
    "            'classifier_stats': self.classifier_stats.copy(),",
    "            'telemetry_summary': {",
    "                'cpu_mean': statistics.mean(self.telemetry['cpu']) if self.telemetry['cpu'] else 0,",
    "                'mem_mean': statistics.mean(self.telemetry['mem']) if self.telemetry['mem'] else 0,",
    "                'latency_mean': statistics.mean(self.telemetry['latency_ms']) if self.telemetry['latency_ms'] else 0",
    "            },",
    "            'run_started': self.start_time.isoformat(),",
    "            'run_ended': datetime.now(timezone.utc).isoformat()",
    "        }",
    "        report = {",
    "            'name': self.name,",
    "            'metrics': self.metrics,",
    "            'results_sample': self.results[:min(20, len(self.results))]",
    "        }",
    "        out = json.dumps(report, indent=2)",
    "        self._write_report(out)",
    "        self._log('Final report generated')",
    "        self.status = 'completed'",
    "",
    "    def _write_report(self, text):",
    "        fn = f'sentinel_report_{int(time.time())}.json'",
    "        with open(fn, 'w', encoding='utf-8') as f:",
    "            f.write(text)",
    "        self._log(f'Report written to {fn}')",
    "",
    "    def _log(self, msg):",
    "        ts = datetime.now(timezone.utc).isoformat()",
    "        entry = {'ts': ts, 'status': self.status, 'msg': msg}",
    "        self.logs.append(entry)",
    "        if self.config['verbose']:",
    "            print(f'[{ts}] {msg}')",
    "",
    "if __name__ == '__main__':",
    "    sentinel = Sentinel(verbose=True)",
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
