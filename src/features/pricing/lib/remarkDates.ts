import { format, isValid, parse } from "date-fns";

export function remarkRequiresDateRange(remark: string): boolean {
  const r = remark.trim().toLowerCase();
  return r === "holiday" || r === "event";
}

export function ymdStringToDate(s: string): Date | undefined {
  if (!String(s ?? "").trim()) return undefined;
  const d = parse(String(s).trim(), "yyyy-MM-dd", new Date());
  return isValid(d) ? d : undefined;
}

export function dateToYmdString(d: Date | undefined): string {
  if (!d) return "";
  return format(d, "yyyy-MM-dd");
}

/** Parse API date string to `yyyy-MM-dd` for the form. */
export function hydrateYmdFromApi(raw: unknown): string {
  if (typeof raw !== "string" || !raw.trim()) return "";
  const t = raw.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(t)) return t;
  const d = new Date(t);
  if (Number.isNaN(d.getTime())) return "";
  return format(d, "yyyy-MM-dd");
}

export function hydrateTabRemarkDates(
  tab: { startDate: string; endDate: string },
  t: Record<string, unknown>,
) {
  if (typeof t.startDate === "string" && t.startDate.trim()) {
    tab.startDate = hydrateYmdFromApi(t.startDate);
  }
  if (typeof t.endDate === "string" && t.endDate.trim()) {
    tab.endDate = hydrateYmdFromApi(t.endDate);
  }
}

/** UTC midnight ISO string for the picked calendar day (API `startDate`). */
export function ymdToApiIso(ymd: string): string | undefined {
  const d = ymdStringToDate(String(ymd ?? "").trim());
  if (!d) return undefined;
  return new Date(
    Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()),
  ).toISOString();
}

/** End of that calendar day UTC (`23:59:59.000Z`) — API `endDate` for remark windows. */
export function ymdToApiEndOfDayIso(ymd: string): string | undefined {
  const d = ymdStringToDate(String(ymd ?? "").trim());
  if (!d) return undefined;
  return new Date(
    Date.UTC(
      d.getFullYear(),
      d.getMonth(),
      d.getDate(),
      23,
      59,
      59,
      0,
    ),
  ).toISOString();
}
