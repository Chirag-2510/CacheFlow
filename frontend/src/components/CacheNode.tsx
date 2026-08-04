type CacheNodeProps = {
  keyName: string;
  value: string;
  ttl: string;

  selected?: boolean;

  onClick?: () => void;
};

export default function CacheNode({
  keyName,
  value,
  ttl,
  selected = false,
  onClick,
}: CacheNodeProps) {
  return (
    <div
      onClick={onClick}
      className={`
        w-56
        cursor-pointer
        overflow-hidden
        rounded-xl
        border
        bg-[var(--bg-primary)]
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-xl

        ${
          selected
            ? "border-blue-500 shadow-[0_0_25px_rgba(59,130,246,0.45)] scale-105"
            : "border-[var(--border)] hover:border-[var(--accent)]"
        }
      `}
    >
      {/* Header */}

      <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">

        <span className="font-semibold">
          {keyName}
        </span>

        <span className="text-xs uppercase text-[var(--text-secondary)]">
          KEY
        </span>

      </div>

      {/* Value */}

      <div className="px-4 py-4">

        <p className="text-xs uppercase tracking-widest text-[var(--text-secondary)]">
          Value
        </p>

        <p className="mt-2 break-all">
          {value}
        </p>

      </div>

      {/* Footer */}

      <div className="flex justify-between border-t border-[var(--border)] px-4 py-3">

        <span className="text-xs text-[var(--text-secondary)]">
          TTL
        </span>

        <span className="text-xs font-semibold">
          {ttl}
        </span>

      </div>
    </div>
  );
}