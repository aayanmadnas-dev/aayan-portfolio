// src/utils/academic.ts
// Dynamic semester calculation utility.
// Respects configurable schedule, allows manual overrides,
// never invents unconfigured start dates, and handles graceful fallbacks.

export interface AcademicScheduleConfig {
  /** Configurable academic start date (ISO string e.g., '2024-08-01'). Leave null if unconfigured. */
  startDate: string | null;
  /** Configurable duration of each semester in months. Default: 6 */
  semesterDurationMonths: number;
  /** Total semesters in the degree program (e.g., 8 for 4-year B.Tech). Default: 8 */
  totalSemesters: number;
  /** Manual correction override value. If set, overrides automatic calculation. */
  manualOverrideSemester: number | null;
  /** Fallback semester to display when start date is unconfigured. Default: 3 */
  initialFallbackSemester: number;
}

export interface SemesterCalculationResult {
  /** Numerical semester (1-8) */
  semesterNumber: number;
  /** Formatted ordinal label e.g., "3rd Semester" */
  semesterLabel: string;
  /** Suffix e.g., "rd", "th", "st", "nd" */
  suffix: string;
  /** Whether the value was dynamically calculated from a real configured date */
  isCalculated: boolean;
  /** Progress through degree program (0-100%) */
  progressPercentage: number;
  /** Program phase status */
  statusLabel: string;
}

/**
 * Returns the English ordinal suffix for a number (1st, 2nd, 3rd, 4th, etc.)
 */
export function getOrdinalSuffix(n: number): string {
  const j = n % 10;
  const k = n % 100;
  if (j === 1 && k !== 11) return 'st';
  if (j === 2 && k !== 12) return 'nd';
  if (j === 3 && k !== 13) return 'rd';
  return 'th';
}

/**
 * Calculates current semester and status based on configuration.
 */
export function calculateCurrentSemester(config: AcademicScheduleConfig): SemesterCalculationResult {
  const total = config.totalSemesters || 8;

  // 1. If manual override is explicitly provided, use it
  if (typeof config.manualOverrideSemester === 'number' && config.manualOverrideSemester > 0) {
    const sem = Math.min(total, config.manualOverrideSemester);
    const suffix = getOrdinalSuffix(sem);
    return {
      semesterNumber: sem,
      semesterLabel: `${sem}${suffix} Semester`,
      suffix,
      isCalculated: false,
      progressPercentage: Math.round((sem / total) * 100),
      statusLabel: 'Current Semester',
    };
  }

  // 2. If start date is not configured, gracefully fall back
  if (!config.startDate) {
    const sem = config.initialFallbackSemester || 3;
    const suffix = getOrdinalSuffix(sem);
    return {
      semesterNumber: sem,
      semesterLabel: `${sem}${suffix} Semester`,
      suffix,
      isCalculated: false,
      progressPercentage: Math.round((sem / total) * 100),
      statusLabel: 'Current Semester (Baseline)',
    };
  }

  // 3. Compute dynamic progression from configured start date
  const parsedStart = new Date(config.startDate);
  if (isNaN(parsedStart.getTime())) {
    const sem = config.initialFallbackSemester || 3;
    const suffix = getOrdinalSuffix(sem);
    return {
      semesterNumber: sem,
      semesterLabel: `${sem}${suffix} Semester`,
      suffix,
      isCalculated: false,
      progressPercentage: Math.round((sem / total) * 100),
      statusLabel: 'Fallback (Invalid Start Date)',
    };
  }

  const now = new Date();
  const monthsDiff = (now.getFullYear() - parsedStart.getFullYear()) * 12 + (now.getMonth() - parsedStart.getMonth());
  const duration = config.semesterDurationMonths || 6;

  // Calculate semester: month 0-5 = Sem 1, month 6-11 = Sem 2, month 12-17 = Sem 3, etc.
  const rawSemester = Math.floor(monthsDiff / duration) + 1;
  const clampedSemester = Math.max(1, Math.min(total, rawSemester));
  const suffix = getOrdinalSuffix(clampedSemester);

  let statusLabel = 'In Progress';
  if (rawSemester > total) {
    statusLabel = 'Completed';
  } else if (rawSemester === clampedSemester) {
    statusLabel = 'Active Semester';
  }

  return {
    semesterNumber: clampedSemester,
    semesterLabel: `${clampedSemester}${suffix} Semester`,
    suffix,
    isCalculated: true,
    progressPercentage: Math.round((clampedSemester / total) * 100),
    statusLabel,
  };
}

