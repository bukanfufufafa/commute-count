"use client";

import * as React from "react";
import { toast } from "@/components/ui/toast";
import BayesianBanner from "./bayesian-banner";
import CommuteHistoryTable from "./commute-history-table";
import CumulativeCostChart from "./cumulative-cost-chart";
import {
  INITIAL_MONTHLY_DATA,
  buildCumulativeSeries,
  calculateSampleStdDev,
} from "./data";
import HeaderSection from "./header-section";
import LogCommuteModal from "./log-commute-modal";
import type { CommuteLogEntry, MonthlyCommuteConfig } from "./types";

export default function LogsView() {
  const [monthsData, setMonthsData] =
    React.useState<MonthlyCommuteConfig[]>(INITIAL_MONTHLY_DATA);
  const [selectedMonthId, setSelectedMonthId] = React.useState<string>(
    INITIAL_MONTHLY_DATA[0]?.id ?? "2026-11",
  );
  const [recalibratedByMonth, setRecalibratedByMonth] = React.useState<
    Record<string, boolean>
  >({});
  const [isLogModalOpen, setIsLogModalOpen] = React.useState(false);

  const selectedMonth = React.useMemo(
    () =>
      monthsData.find((month) => month.id === selectedMonthId) ?? monthsData[0],
    [monthsData, selectedMonthId],
  );

  const isRecalibrated = selectedMonth
    ? Boolean(recalibratedByMonth[selectedMonth.id])
    : false;

  const actualStdMins = React.useMemo(
    () =>
      selectedMonth
        ? calculateSampleStdDev(
            selectedMonth.entries.map((entry) => entry.trafficDelayMins),
          )
        : 0,
    [selectedMonth],
  );

  const chartPoints = React.useMemo(
    () =>
      selectedMonth ? buildCumulativeSeries(selectedMonth, isRecalibrated) : [],
    [selectedMonth, isRecalibrated],
  );

  if (!selectedMonth) return null;

  const handleRecalibrate = () => {
    setRecalibratedByMonth((prev) => ({
      ...prev,
      [selectedMonth.id]: true,
    }));
    toast.add({
      type: "success",
      title: "Model recalibrated",
      description: `Bayesian confidence band updated using σ = ${actualStdMins.toFixed(1)}m from ${selectedMonth.entries.length} logged days.`,
    });
  };

  const handleAddEntry = (entry: CommuteLogEntry) => {
    setMonthsData((prev) =>
      prev.map((month) =>
        month.id === selectedMonth.id
          ? { ...month, entries: [entry, ...month.entries] }
          : month,
      ),
    );
    toast.add({
      type: "success",
      title: "Commute logged",
      description: `Added ${entry.dateLabel} (${entry.route}) to ${selectedMonth.label}.`,
    });
  };

  const handleExportCsv = () => {
    const header = [
      "Date",
      "Route",
      "Actual Traffic Delay (mins)",
      "Est. Fuel Used (L)",
      "Actual Cost (Rp)",
      "Variance",
    ];

    const rows = [...selectedMonth.entries]
      .sort((a, b) => b.isoDate.localeCompare(a.isoDate))
      .map((entry) => [
        `"${entry.dateLabel}"`,
        `"${entry.route}"`,
        entry.trafficDelayMins,
        entry.estFuelUsedL.toFixed(2),
        entry.actualCostRp,
        `"${entry.variance}"`,
      ]);

    const csvContent = [header.join(","), ...rows.map((r) => r.join(","))].join(
      "\n",
    );
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `commute-log-${selectedMonth.id}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast.add({
      type: "info",
      title: "CSV exported",
      description: `Downloaded commute-log-${selectedMonth.id}.csv`,
    });
  };

  return (
    <div className="space-y-5">
      <HeaderSection
        months={monthsData}
        selectedMonth={selectedMonth}
        onSelectMonth={setSelectedMonthId}
        onOpenLogModal={() => setIsLogModalOpen(true)}
      />

      <BayesianBanner
        daysLogged={selectedMonth.entries.length}
        actualStdMins={actualStdMins}
        initialStdEstimateMins={selectedMonth.initialStdEstimateMins}
        isRecalibrated={isRecalibrated}
        onRecalibrate={handleRecalibrate}
      />

      <CumulativeCostChart
        monthLabel={selectedMonth.label}
        totalDaysInMonth={selectedMonth.totalDaysInMonth}
        points={chartPoints}
      />

      <CommuteHistoryTable
        entries={selectedMonth.entries}
        onExportCsv={handleExportCsv}
      />

      <LogCommuteModal
        open={isLogModalOpen}
        monthId={selectedMonth.id}
        onClose={() => setIsLogModalOpen(false)}
        onSubmit={handleAddEntry}
      />
    </div>
  );
}
