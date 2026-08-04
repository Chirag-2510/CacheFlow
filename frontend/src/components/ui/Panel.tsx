import clsx from "clsx";

type PanelProps = {
  title?: string;
  children?: React.ReactNode;
  className?: string;
};

export default function Panel({
  title,
  children,
  className,
}: PanelProps) {
  return (
    <section
      className={clsx(
        "flex flex-col rounded-xl border border-[var(--border)] bg-[var(--panel)]",
        className
      )}
    >
      {title && (
        <div className="border-b border-[var(--border)] px-5 py-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
            {title}
          </h2>
        </div>
      )}

      <div className="flex-1 p-5">
        {children}
      </div>
    </section>
  );
}