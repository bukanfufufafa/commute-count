"use client";

import * as React from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ROUTE_OPTIONS, formatDateLabel, inferVariance } from "./data";
import type { CommuteLogEntry } from "./types";

interface LogCommuteModalProps {
  open: boolean;
  monthId: string;
  onClose: () => void;
  onSubmit: (entry: CommuteLogEntry) => void;
}

export default function LogCommuteModal({
  open,
  monthId,
  onClose,
  onSubmit,
}: LogCommuteModalProps) {
  const defaultDate = `${monthId}-20`;
  const [isoDate, setIsoDate] = React.useState(defaultDate);
  const [route, setRoute] = React.useState<string>(ROUTE_OPTIONS[0]);
  const [trafficDelayMins, setTrafficDelayMins] = React.useState("19");
  const [estFuelUsedL, setEstFuelUsedL] = React.useState("1.26");
  const [actualCostRp, setActualCostRp] = React.useState("12600");
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (open) {
      setIsoDate(`${monthId}-20`);
      setRoute(ROUTE_OPTIONS[0]);
      setTrafficDelayMins("19");
      setEstFuelUsedL("1.26");
      setActualCostRp("12600");
      setError(null);
    }
  }, [open, monthId]);

  if (!open) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const delay = Number(trafficDelayMins);
    const fuel = Number(estFuelUsedL);
    const cost = Number(actualCostRp);

    if (!isoDate || Number.isNaN(delay) || delay < 0) {
      setError("Please enter a valid date and traffic delay.");
      return;
    }
    if (Number.isNaN(fuel) || fuel <= 0 || Number.isNaN(cost) || cost <= 0) {
      setError("Fuel used and actual cost must be greater than zero.");
      return;
    }

    const parsedDate = new Date(`${isoDate}T00:00:00`);
    const dayOfMonth = Number.isNaN(parsedDate.getTime())
      ? 1
      : parsedDate.getDate();

    onSubmit({
      id: `log-${Date.now()}`,
      isoDate,
      dayOfMonth,
      dateLabel: formatDateLabel(isoDate),
      route,
      trafficDelayMins: Math.round(delay),
      estFuelUsedL: Number(fuel.toFixed(2)),
      actualCostRp: Math.round(cost),
      variance: inferVariance(delay),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="log-commute-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="log-commute-title"
              className="text-orange-2xl text-lg font-semibold"
            >
              Log Today&apos;s Commute
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Record actual traffic delay and fuel cost to update the forecast.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="size-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="commute-date"
              className="text-orange-2xl block text-xs font-medium"
            >
              Date
            </label>
            <Input
              id="commute-date"
              type="date"
              value={isoDate}
              onChange={(e) => setIsoDate(e.target.value)}
              className="h-9"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="commute-route"
              className="text-orange-2xl block text-xs font-medium"
            >
              Route
            </label>
            <select
              id="commute-route"
              value={route}
              onChange={(e) => setRoute(e.target.value)}
              className="border-input focus-visible:border-ring focus-visible:ring-ring/50 h-9 w-full rounded-lg border bg-white px-2.5 text-sm outline-none focus-visible:ring-3"
            >
              {ROUTE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <label
                htmlFor="commute-delay"
                className="text-orange-2xl block text-xs font-medium"
              >
                Delay (mins)
              </label>
              <Input
                id="commute-delay"
                type="number"
                min={0}
                value={trafficDelayMins}
                onChange={(e) => setTrafficDelayMins(e.target.value)}
                className="h-9 font-mono"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="commute-fuel"
                className="text-orange-2xl block text-xs font-medium"
              >
                Fuel (L)
              </label>
              <Input
                id="commute-fuel"
                type="number"
                step="0.01"
                min={0.1}
                value={estFuelUsedL}
                onChange={(e) => {
                  const val = e.target.value;
                  setEstFuelUsedL(val);
                  const numeric = Number(val);
                  if (!Number.isNaN(numeric) && numeric > 0) {
                    setActualCostRp(String(Math.round(numeric * 10000)));
                  }
                }}
                className="h-9 font-mono"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="commute-cost"
                className="text-orange-2xl block text-xs font-medium"
              >
                Cost (Rp)
              </label>
              <Input
                id="commute-cost"
                type="number"
                min={1000}
                step={100}
                value={actualCostRp}
                onChange={(e) => setActualCostRp(e.target.value)}
                className="h-9 font-mono"
                required
              />
            </div>
          </div>

          {error && <p className="text-destructive text-xs">{error}</p>}

          <div className="flex items-center justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="h-9 cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-orange-lg hover:bg-orange-lg/90 text-orange-2xl h-9 cursor-pointer font-semibold"
            >
              Save Commute
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
