
import { useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock3,
  Cpu,
  RefreshCw,
  Zap,
} from "lucide-react";
import toast from "react-hot-toast";

import StatsTile from "../../../components/StatsTile";
import TokenUsageChart from "../components/TokenUsageChart";
import LatencyChart from "../components/LatencyChart";
import AgentTraceViewer from "../components/AgentTraceViewer";

import {
  getAIUsageSummary,
  getTokenUsage,
  getLatencyData,
  getAgentTraces,
} from "../api/aiMonitoringApi";

export default function AIUsagePage() {
  const [summary, setSummary] = useState(null);
  const [tokens, setTokens] = useState([]);
  const [latency, setLatency] = useState([]);
  const [traces, setTraces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadMonitoringData() {
      setLoading(true);

      try {
        const [summaryData, tokenData, latencyData, traceData] =
          await Promise.all([
            getAIUsageSummary(),
            getTokenUsage(),
            getLatencyData(),
            getAgentTraces(),
          ]);

        if (!active) return;

        setSummary(summaryData);
        setTokens(tokenData);
        setLatency(latencyData);
        setTraces(traceData);
      } catch {
        if (active) toast.error("Unable to load AI monitoring data");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadMonitoringData();

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-64 items-center justify-center gap-3 text-sm text-[var(--muted)]">
        <RefreshCw className="animate-spin" size={18} />
        Loading AI monitoring...
      </div>
    );
  }

  if (!summary) {
    return (
      <div className="rounded-2xl border border-[var(--border)] p-8 text-center text-[var(--muted)]">
        AI monitoring data is unavailable.
      </div>
    );
  }

  const successRate = summary.successRate;

  return (
    <div className="space-y-7">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">
          Administration / AI Monitoring
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--text)]">
          AI Usage & Monitoring
        </h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Monitor AI requests, token consumption, agent performance, and execution workflows.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsTile
          title="Total AI Requests"
          value={summary.totalRequests.toLocaleString()}
          icon={Activity}
        />
        <StatsTile
          title="Tokens Consumed"
          value={`${(summary.totalTokens / 1000000).toFixed(2)}M`}
          icon={Cpu}
        />
        <StatsTile
          title="Average Latency"
          value={`${summary.averageLatency}s`}
          icon={Clock3}
        />
        <StatsTile
          title="Success Rate"
          value={`${successRate}%`}
          icon={CheckCircle2}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center gap-2 text-sm text-[var(--muted)]">
            <Zap size={17} className="text-[var(--brass)]" />
            Successful requests
          </div>
          <p className="mt-2 text-2xl font-bold text-[var(--text)]">
            {summary.successfulRequests.toLocaleString()}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center gap-2 text-sm text-[var(--muted)]">
            <AlertTriangle size={17} className="text-red-500" />
            Failed requests
          </div>
          <p className="mt-2 text-2xl font-bold text-[var(--text)]">
            {summary.failedRequests.toLocaleString()}
          </p>
        </div>
      </div>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-[var(--text)]">Token Consumption</h2>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Daily input and output token usage · Sample weekly data
          </p>
        </div>
        <TokenUsageChart data={tokens} />
      </section>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-[var(--text)]">Agent Response Latency</h2>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Average response time by agent · Seconds
          </p>
        </div>
        <LatencyChart data={latency} />
      </section>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
        <AgentTraceViewer traces={traces} />
      </section>
    </div>
  );
}
