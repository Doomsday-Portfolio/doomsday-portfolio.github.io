import { cn } from "@/lib/utils";

/** Visible marker for content that still needs to be replaced. */
export function PlaceholderBadge({ className, label = "Placeholder" }: { className?: string; label?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-dashed border-amber-400/40 bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-300",
        className,
      )}
      title="Replace this in src/config"
    >
      {label}
    </span>
  );
}
