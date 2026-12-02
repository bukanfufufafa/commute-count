"use client";

import * as React from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatRupiahNumber } from "./data";
import type { CommuteLogEntry, CommuteVariance } from "./types";

interface CommuteHistoryTableProps {
  entries: CommuteLogEntry[];
  onExportCsv: () => void;
}

const VARIANCE_BADGE_STYLES: Record<CommuteVariance, string> = {
  "On Track": "bg-emerald-50 text-emerald-700",
  "Traffic Spike": "bg-orange-sm text-orange-xl",
  "Below Forecast": "bg-sky-50 text-sky-700",
};

export default function CommuteHistoryTable({
  entries,
  onExportCsv,
}: CommuteHistoryTableProps) {
  const [showAll, setShowAll] = React.useState(false);

  const sortedEntries = React.useMemo(
    () =>
      [...entries].sort((a, b) => b.isoDate.localeCompare(a.isoDate)),
    [entries],
  );

  const displayedEntries = showAll
    ? sortedEntries
    : sortedEntries.slice(0, 5);

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-orange-2xl text-base font-semibold tracking-tight">
            Daily Commute History
          </h2>
          <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-400">
            <span>
              {showAll ? "All entries" : "Latest entries"} ·{" "}
              {displayedEntries.length} of {entries.length} commutes
            </span>
            {entries.length > 5 && (
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="text-orange-xl cursor-pointer font-medium hover:underline"
              >
                {showAll ? "Show latest 5" : "View all"}
              </button>
            )}
          </div>
        </div>

        <Button
          variant="outline"
          onClick={onExportCsv}
          className="text-orange-2xl h-8.5 cursor-pointer gap-1.5 rounded-lg border-slate-200 bg-white px-3.5 text-xs font-medium shadow-none hover:bg-slate-50"
        >
          <Download className="size-3.5 text-slate-500" />
          <span>Export CSV</span>
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-100 text-xs font-medium text-slate-400">
              <th className="px-6 py-3.5 font-medium">Date</th>
              <th className="px-6 py-3.5 font-medium">Route</th>
              <th className="px-6 py-3.5 font-medium">
                Actual Traffic Delay (mins)
              </th>
              <th className="px-6 py-3.5 font-medium">Est. Fuel Used (L)</th>
              <th className="px-6 py-3.5 font-medium">Actual Cost (Rp)</th>
              <th className="px-6 py-3.5 font-medium">Variance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {displayedEntries.map((entry) => (
              <tr key={entry.id} className="transition hover:bg-slate-50/70">
                <td className="px-6 py-4 text-xs font-medium text-slate-600">
                  {entry.dateLabel}
                </td>
                <td className="text-orange-2xl px-6 py-4 text-xs font-medium">
                  {entry.route}
                </td>
                <td className="px-6 py-4 font-mono text-xs text-slate-700">
                  {entry.trafficDelayMins}
                </td>
                <td className="px-6 py-4 font-mono text-xs text-slate-700">
                  {entry.estFuelUsedL.toFixed(2)}
                </td>
                <td className="px-6 py-4 font-mono text-xs text-slate-700">
                  {formatRupiahNumber(entry.actualCostRp)}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${VARIANCE_BADGE_STYLES[entry.variance]}`}
                  >
                    {entry.variance}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
