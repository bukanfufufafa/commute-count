import type {
  ChartDayPoint,
  CommuteVariance,
  MonthlyCommuteConfig,
} from "./types";

export const ROUTE_OPTIONS = [
  "Cileunyi – Kampus UPI",
  "Alternative Ring Road",
  "Weekend City Loop",
] as const;

export const INITIAL_MONTHLY_DATA: MonthlyCommuteConfig[] = [
  {
    id: "2026-11",
    label: "November 2026",
    totalDaysInMonth: 30,
    initialStdEstimateMins: 15,
    predictedDailyCostRp: 9650,
    dailyUncertaintyRp: 10500,
    entries: [
      {
        id: "nov-19",
        isoDate: "2026-11-19",
        dayOfMonth: 19,
        dateLabel: "19 Nov 2026",
        route: "Cileunyi – Kampus UPI",
        trafficDelayMins: 18,
        estFuelUsedL: 1.29,
        actualCostRp: 12900,
        variance: "On Track",
      },
      {
        id: "nov-18",
        isoDate: "2026-11-18",
        dayOfMonth: 18,
        dateLabel: "18 Nov 2026",
        route: "Cileunyi – Kampus UPI",
        trafficDelayMins: 21,
        estFuelUsedL: 1.32,
        actualCostRp: 13200,
        variance: "On Track",
      },
      {
        id: "nov-17",
        isoDate: "2026-11-17",
        dayOfMonth: 17,
        dateLabel: "17 Nov 2026",
        route: "Cileunyi – Kampus UPI",
        trafficDelayMins: 16,
        estFuelUsedL: 1.21,
        actualCostRp: 12100,
        variance: "On Track",
      },
      {
        id: "nov-16",
        isoDate: "2026-11-16",
        dayOfMonth: 16,
        dateLabel: "16 Nov 2026",
        route: "Cileunyi – Kampus UPI",
        trafficDelayMins: 20,
        estFuelUsedL: 1.3,
        actualCostRp: 13000,
        variance: "On Track",
      },
      {
        id: "nov-12",
        isoDate: "2026-11-12",
        dayOfMonth: 12,
        dateLabel: "12 Nov 2026",
        route: "Cileunyi – Kampus UPI",
        trafficDelayMins: 42,
        estFuelUsedL: 1.39,
        actualCostRp: 13900,
        variance: "Traffic Spike",
      },
      {
        id: "nov-11",
        isoDate: "2026-11-11",
        dayOfMonth: 11,
        dateLabel: "11 Nov 2026",
        route: "Cileunyi – Kampus UPI",
        trafficDelayMins: 17,
        estFuelUsedL: 1.24,
        actualCostRp: 12400,
        variance: "On Track",
      },
      {
        id: "nov-10",
        isoDate: "2026-11-10",
        dayOfMonth: 10,
        dateLabel: "10 Nov 2026",
        route: "Cileunyi – Kampus UPI",
        trafficDelayMins: 22,
        estFuelUsedL: 1.28,
        actualCostRp: 12800,
        variance: "On Track",
      },
      {
        id: "nov-09",
        isoDate: "2026-11-09",
        dayOfMonth: 9,
        dateLabel: "09 Nov 2026",
        route: "Cileunyi – Kampus UPI",
        trafficDelayMins: 15,
        estFuelUsedL: 1.22,
        actualCostRp: 12200,
        variance: "On Track",
      },
      {
        id: "nov-07",
        isoDate: "2026-11-07",
        dayOfMonth: 7,
        dateLabel: "07 Nov 2026",
        route: "Cileunyi – Kampus UPI",
        trafficDelayMins: 24,
        estFuelUsedL: 1.31,
        actualCostRp: 13100,
        variance: "On Track",
      },
      {
        id: "nov-05",
        isoDate: "2026-11-05",
        dayOfMonth: 5,
        dateLabel: "05 Nov 2026",
        route: "Cileunyi – Kampus UPI",
        trafficDelayMins: 19,
        estFuelUsedL: 1.25,
        actualCostRp: 12500,
        variance: "On Track",
      },
      {
        id: "nov-04",
        isoDate: "2026-11-04",
        dayOfMonth: 4,
        dateLabel: "04 Nov 2026",
        route: "Cileunyi – Kampus UPI",
        trafficDelayMins: 13,
        estFuelUsedL: 1.2,
        actualCostRp: 12000,
        variance: "On Track",
      },
      {
        id: "nov-03",
        isoDate: "2026-11-03",
        dayOfMonth: 3,
        dateLabel: "03 Nov 2026",
        route: "Cileunyi – Kampus UPI",
        trafficDelayMins: 12,
        estFuelUsedL: 1.26,
        actualCostRp: 12600,
        variance: "On Track",
      },
      {
        id: "nov-02",
        isoDate: "2026-11-02",
        dayOfMonth: 2,
        dateLabel: "02 Nov 2026",
        route: "Cileunyi – Kampus UPI",
        trafficDelayMins: 11,
        estFuelUsedL: 1.23,
        actualCostRp: 12300,
        variance: "On Track",
      },
      {
        id: "nov-01",
        isoDate: "2026-11-01",
        dayOfMonth: 1,
        dateLabel: "01 Nov 2026",
        route: "Cileunyi – Kampus UPI",
        trafficDelayMins: 50,
        estFuelUsedL: 1.32,
        actualCostRp: 13200,
        variance: "Traffic Spike",
      },
    ],
  },
  {
    id: "2026-10",
    label: "October 2026",
    totalDaysInMonth: 31,
    initialStdEstimateMins: 15,
    predictedDailyCostRp: 9400,
    dailyUncertaintyRp: 10200,
    entries: [
      {
        id: "oct-29",
        isoDate: "2026-10-29",
        dayOfMonth: 29,
        dateLabel: "29 Oct 2026",
        route: "Cileunyi – Kampus UPI",
        trafficDelayMins: 23,
        estFuelUsedL: 1.31,
        actualCostRp: 13100,
        variance: "On Track",
      },
      {
        id: "oct-27",
        isoDate: "2026-10-27",
        dayOfMonth: 27,
        dateLabel: "27 Oct 2026",
        route: "Cileunyi – Kampus UPI",
        trafficDelayMins: 19,
        estFuelUsedL: 1.27,
        actualCostRp: 12700,
        variance: "On Track",
      },
      {
        id: "oct-24",
        isoDate: "2026-10-24",
        dayOfMonth: 24,
        dateLabel: "24 Oct 2026",
        route: "Alternative Ring Road",
        trafficDelayMins: 14,
        estFuelUsedL: 1.18,
        actualCostRp: 11800,
        variance: "Below Forecast",
      },
      {
        id: "oct-21",
        isoDate: "2026-10-21",
        dayOfMonth: 21,
        dateLabel: "21 Oct 2026",
        route: "Cileunyi – Kampus UPI",
        trafficDelayMins: 39,
        estFuelUsedL: 1.38,
        actualCostRp: 13800,
        variance: "Traffic Spike",
      },
      {
        id: "oct-18",
        isoDate: "2026-10-18",
        dayOfMonth: 18,
        dateLabel: "18 Oct 2026",
        route: "Cileunyi – Kampus UPI",
        trafficDelayMins: 20,
        estFuelUsedL: 1.26,
        actualCostRp: 12600,
        variance: "On Track",
      },
      {
        id: "oct-14",
        isoDate: "2026-10-14",
        dayOfMonth: 14,
        dateLabel: "14 Oct 2026",
        route: "Cileunyi – Kampus UPI",
        trafficDelayMins: 18,
        estFuelUsedL: 1.25,
        actualCostRp: 12500,
        variance: "On Track",
      },
      {
        id: "oct-10",
        isoDate: "2026-10-10",
        dayOfMonth: 10,
        dateLabel: "10 Oct 2026",
        route: "Cileunyi – Kampus UPI",
        trafficDelayMins: 25,
        estFuelUsedL: 1.32,
        actualCostRp: 13200,
        variance: "On Track",
      },
      {
        id: "oct-06",
        isoDate: "2026-10-06",
        dayOfMonth: 6,
        dateLabel: "06 Oct 2026",
        route: "Cileunyi – Kampus UPI",
        trafficDelayMins: 21,
        estFuelUsedL: 1.28,
        actualCostRp: 12800,
        variance: "On Track",
      },
      {
        id: "oct-02",
        isoDate: "2026-10-02",
        dayOfMonth: 2,
        dateLabel: "02 Oct 2026",
        route: "Cileunyi – Kampus UPI",
        trafficDelayMins: 16,
        estFuelUsedL: 1.22,
        actualCostRp: 12200,
        variance: "On Track",
      },
    ],
  },
];

export function formatRupiahNumber(value: number): string {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function formatDateLabel(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  const day = String(parsed.getDate()).padStart(2, "0");
  const month = parsed.toLocaleString("en-US", { month: "short" });
  const year = parsed.getFullYear();
  return `${day} ${month} ${year}`;
}

export function inferVariance(trafficDelayMins: number): CommuteVariance {
  if (trafficDelayMins >= 35) return "Traffic Spike";
  if (trafficDelayMins <= 12) return "Below Forecast";
  return "On Track";
}

export function calculateSampleStdDev(values: number[]): number {
  if (values.length < 2) return 0;
  const mean = values.reduce((sum, v) => sum + v, 0) / values.length;
  const variance =
    values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / (values.length - 1);
  return Math.sqrt(variance);
}

export function buildCumulativeSeries(
  month: MonthlyCommuteConfig,
  recalibrated: boolean,
): ChartDayPoint[] {
  const sortedEntries = [...month.entries].sort(
    (a, b) => a.dayOfMonth - b.dayOfMonth,
  );
  const maxLoggedDay =
    sortedEntries.length > 0
      ? Math.max(...sortedEntries.map((entry) => entry.dayOfMonth))
      : 0;

  const dailyCostByDay = new Map<number, { cost: number; label: string }>();
  for (const entry of sortedEntries) {
    const existing = dailyCostByDay.get(entry.dayOfMonth);
    dailyCostByDay.set(entry.dayOfMonth, {
      cost: (existing?.cost ?? 0) + entry.actualCostRp,
      label: entry.dateLabel,
    });
  }

  const empiricalStd = calculateSampleStdDev(
    sortedEntries.map((entry) => entry.trafficDelayMins),
  );
  const uncertaintyScale = recalibrated
    ? Math.max(0.65, empiricalStd / month.initialStdEstimateMins)
    : 1;

  const points: ChartDayPoint[] = [];
  let runningActual = 0;

  for (let day = 1; day <= month.totalDaysInMonth; day += 1) {
    const progress = (day - 1) / Math.max(1, month.totalDaysInMonth - 1);
    const expectedCumulative = Math.round(
      progress * month.predictedDailyCostRp * month.totalDaysInMonth,
    );
    const halfBand = Math.round(
      (6500 + Math.sqrt(day) * month.dailyUncertaintyRp * 0.9) *
        uncertaintyScale,
    );

    const dayRecord = dailyCostByDay.get(day);
    if (dayRecord) {
      runningActual += dayRecord.cost;
    }

    const hasActualUpToHere = maxLoggedDay > 0 && day <= maxLoggedDay;

    points.push({
      day,
      expectedCumulative,
      ciLower: Math.max(0, expectedCumulative - halfBand),
      ciUpper: expectedCumulative + halfBand,
      actualCumulative: hasActualUpToHere
        ? day === 1 && !dayRecord
          ? 0
          : runningActual
        : null,
      entryDateLabel: dayRecord?.label ?? null,
    });
  }

  return points;
}
