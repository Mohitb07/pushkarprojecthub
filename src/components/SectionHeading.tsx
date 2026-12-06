interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

/**
 * Shared heading block styled with the blue & orange portfolio theme.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-2xl">
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="h-3.5 w-[3px] rounded-full bg-accent"
        />
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
          {eyebrow}
        </p>
      </div>
      <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}
