export type CommuteVariance = "On Track" | "Traffic Spike" | "Below Forecast";

export interface CommuteLogEntry {
  id: string;
  /** ISO date string YYYY-MM-DD */
  isoDate: string;
  /** Day of month (1-31) */
  dayOfMonth: number;
  /** Display date e.g. "19 Nov 2026" */
  dateLabel: string;
  route: string;
  trafficDelayMins: number;
  estFuelUsedL: number;
  actualCostRp: number;
  variance: CommuteVariance;
}

export interface MonthlyCommuteConfig {
  id: string;
  label: string;
  totalDaysInMonth: number;
  initialStdEstimateMins: number;
  predictedDailyCostRp: number;
  dailyUncertaintyRp: number;
  entries: CommuteLogEntry[];
}

export interface ChartDayPoint {
  day: number;
  expectedCumulative: number;
  ciLower: number;
  ciUpper: number;
  actualCumulative: number | null;
  entryDateLabel: string | null;
}
