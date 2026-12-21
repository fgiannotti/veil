const COOLDOWN_MS = 30 * 24 * 60 * 60 * 1000;
const TZ = "America/Argentina/Buenos_Aires";

/** Calendar month key in Argentina (YYYY-MM). */
export function calendarMonthKey(d: Date): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ,
    year: "numeric",
    month: "2-digit",
  }).formatToParts(d);
  const year = parts.find((p) => p.type === "year")?.value;
  const month = parts.find((p) => p.type === "month")?.value;
  return `${year}-${month}`;
}

/**
 * Block a new salary create if the user already created one in the same
 * calendar month (AR) or within the last 30 days.
 */
export function salaryCreateBlocked(
  lastCreatedAt: Date,
  now: Date = new Date(),
): { blocked: true; reason: "calendar_month" | "cooldown_30d" } | { blocked: false } {
  if (calendarMonthKey(lastCreatedAt) === calendarMonthKey(now)) {
    return { blocked: true, reason: "calendar_month" };
  }
  if (now.getTime() - lastCreatedAt.getTime() < COOLDOWN_MS) {
    return { blocked: true, reason: "cooldown_30d" };
  }
  return { blocked: false };
}

export function salaryCreateCooldownMessage(
  reason: "calendar_month" | "cooldown_30d",
): string {
  switch (reason) {
    case "calendar_month":
      return "Ya cargaste un sueldo este mes. Podés cargar otro el mes que viene (y al menos 30 días después de la última carga).";
    case "cooldown_30d":
      return "Ya cargaste un sueldo hace menos de 30 días. Esperá un poco antes de cargar otro.";
    default: {
      const _exhaustive: never = reason;
      return String(_exhaustive);
    }
  }
}
