/** UI select values → API `remarkType` (ALL_CAPS, multi-word SNAKE_CASE). */
export function remarkTypeToApi(uiRemark: string): string {
  const t = uiRemark.trim();
  if (!t) return "STANDARD";
  return t
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.toUpperCase())
    .join("_");
}

/** API `remarkType` → Title Case for UI selects. */
export function remarkTypeFromApi(api: string | undefined): string {
  if (!api?.trim()) return "Standard";
  const parts = api.trim().toLowerCase().split(/_+/).filter(Boolean);
  if (!parts.length) return "Standard";
  return parts.map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(" ");
}
