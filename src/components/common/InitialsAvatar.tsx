import { cn } from "@/lib/utils";

/** Up to two initials, like "Abebe Kebede" -> "AK". */
const getInitials = (name?: string | null) => {
  const parts = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  const first = parts[0][0];
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
};

/**
 * Round avatar with the user's initials, rendered locally so names are not
 * sent to a third-party avatar service. Size it with className (w-/h-).
 */
export default function InitialsAvatar({
  name,
  className,
}: {
  name?: string | null;
  className?: string;
}) {
  return (
    <span
      role="img"
      aria-label={`${name || "User"} avatar`}
      className={cn(
        "inline-flex shrink-0 select-none items-center justify-center rounded-full bg-[#0B1120] font-medium text-white",
        className,
      )}
    >
      {getInitials(name)}
    </span>
  );
}
