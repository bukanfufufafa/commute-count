"use client";

import { ChevronDown, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { MonthlyCommuteConfig } from "./types";

interface HeaderSectionProps {
  months: MonthlyCommuteConfig[];
  selectedMonth: MonthlyCommuteConfig;
  onSelectMonth: (monthId: string) => void;
  onOpenLogModal: () => void;
}

export default function HeaderSection({
  months,
  selectedMonth,
  onSelectMonth,
  onOpenLogModal,
}: HeaderSectionProps) {
  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-orange-2xl text-3xl font-bold tracking-tight">
          Daily Commute Log
        </h1>
        <p className="text-sm text-slate-500">
          Turn everyday journeys into a more accurate forecast.
        </p>
      </div>

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="outline"
                  className="text-orange-2xl h-9 cursor-pointer gap-2 rounded-lg border-slate-200 bg-white px-3.5 text-sm font-medium shadow-none hover:bg-slate-50"
                />
              }
            >
              <span>{selectedMonth.label}</span>
              <ChevronDown className="size-4 text-slate-500" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="min-w-44">
              {months.map((month) => (
                <DropdownMenuItem
                  key={month.id}
                  onClick={() => onSelectMonth(month.id)}
                  className={`cursor-pointer ${
                    month.id === selectedMonth.id
                      ? "bg-orange-sm text-orange-xl font-medium"
                      : ""
                  }`}
                >
                  {month.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <span className="text-xs font-medium text-slate-500">
            {selectedMonth.entries.length} commute days recorded
          </span>
        </div>

        <Button
          onClick={onOpenLogModal}
          className="bg-orange-lg hover:bg-orange-lg/90 text-orange-2xl h-9.5 cursor-pointer rounded-lg px-4 font-semibold shadow-none"
        >
          <Plus className="mr-1.5 size-4" />
          <span>Log Today&apos;s Commute</span>
        </Button>
      </div>
    </section>
  );
}
