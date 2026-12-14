
import { useState } from "react";
import { Download, FileJson, FileSpreadsheet } from "lucide-react";
import toast from "react-hot-toast";

function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = filename;
  anchor.click();

  URL.revokeObjectURL(url);
}

function toCsv(rows) {
  if (!rows.length) return "";

  const headers = Object.keys(rows[0]);
  const escape = (value) => {
    const text = String(value ?? "");
    return `"${text.replace(/"/g, '""')}"`;
  };

  return [
    headers.map(escape).join(","),
    ...rows.map((row) => headers.map((key) => escape(row[key])).join(",")),
  ].join("\n");
}

export default function ReportExportButton({ report }) {
  const [format, setFormat] = useState("csv");

  const exportReport = () => {
    if (!report) {
      toast.error("No report data available");
      return;
    }

    const filename = `eduagent-report-${report.period}-${Date.now()}`;

    if (format === "json") {
      downloadFile(
        JSON.stringify(report, null, 2),
        `${filename}.json`,
        "application/json"
      );
    } else {
      const csv = [
        "OVERVIEW",
        toCsv([report.overview]),
        "",
        "ENGAGEMENT",
        toCsv(report.engagement),
        "",
        "COURSE COMPLETION",
        toCsv(report.courses),
        "",
        "COHORT PERFORMANCE",
        toCsv(report.cohorts),
      ].join("\n");

      downloadFile(csv, `${filename}.csv`, "text/csv;charset=utf-8");
    }

    toast.success("Report downloaded");
  };

  return (
    <div className="flex items-center gap-2">
      <select
        value={format}
        onChange={(e) => setFormat(e.target.value)}
        className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text)]"
      >
        <option value="csv">CSV</option>
        <option value="json">JSON</option>
      </select>

      <button
        onClick={exportReport}
        disabled={!report}
        className="inline-flex items-center gap-2 rounded-xl bg-[var(--ink)] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-40"
      >
        <Download size={16} />
        Export
      </button>
    </div>
  );
}
