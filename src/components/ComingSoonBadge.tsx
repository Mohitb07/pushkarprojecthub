interface ComingSoonBadgeProps {
  label?: string;
}

/**
 * Reusable orange-accented status pill for upcoming portfolio sections.
 */
export function ComingSoonBadge({ label = "Coming Soon" }: ComingSoonBadgeProps) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent/12 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
      <span
        aria-hidden="true"
        className="h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_rgba(255,140,0,0.8)]"
      />
      {label}
    </span>
  );
}
