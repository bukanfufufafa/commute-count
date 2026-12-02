"use client";

import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BayesianBannerProps {
  daysLogged: number;
  actualStdMins: number;
  initialStdEstimateMins: number;
  isRecalibrated: boolean;
  onRecalibrate: () => void;
}

export default function BayesianBanner({
  daysLogged,
  actualStdMins,
  initialStdEstimateMins,
  isRecalibrated,
  onRecalibrate,
}: BayesianBannerProps) {
  const formattedStd = actualStdMins.toFixed(1);
  const isLower = actualStdMins < initialStdEstimateMins;

  return (
    <section
      aria-label="Empirical Bayesian Update"
      className="border-orange-md/80 bg-orange-sm/45 flex flex-col justify-between gap-4 rounded-2xl border px-6 py-4 sm:flex-row sm:items-center"
    >
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <h2 className="text-orange-2xl text-sm font-semibold">
            Empirical Bayesian Update
          </h2>
          {isRecalibrated && (
            <span className="bg-orange-sm text-orange-xl inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium">
              <CheckCircle2 className="size-3" />
              Recalibrated
            </span>
          )}
        </div>
        <p className="text-xs text-slate-600">
          {daysLogged} days logged this month. Your actual traffic std deviation
          (σ = {formattedStd}m) is {isLower ? "lower" : "higher"} than your
          initial estimate ({initialStdEstimateMins}m).
        </p>
      </div>

      <Button
        variant="outline"
        onClick={onRecalibrate}
        className="text-orange-2xl h-9 shrink-0 cursor-pointer rounded-lg border-slate-200 bg-white px-4 text-xs font-semibold shadow-none hover:bg-slate-50"
      >
        {isRecalibrated ? "Model Recalibrated" : "Recalibrate Model"}
      </Button>
    </section>
  );
}
