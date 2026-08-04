type CacheNodeProps = {
  keyName: string;
  value: string;
  ttl: string;
};

export default function CacheNode({
  keyName,
  value,
  ttl,
}: CacheNodeProps) {
  return (
    <div
      className="
        w-56
        cursor-pointer
        overflow-hidden
        rounded-xl
        border
        border-[var(--border)]
        bg-[var(--bg-primary)]
        transition-all
        duration-200
        hover:-translate-y-1
        hover:border-[var(--accent)]
        hover:shadow-xl
      "
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
        <span className="font-semibold">{keyName}</span>

        <span className="text-xs uppercase text-[var(--text-secondary)]">
          KEY
        </span>
      </div>

      {/* Value */}
      <div className="px-4 py-4">
        <p className="text-xs uppercase tracking-widest text-[var(--text-secondary)]">
          Value
        </p>

        <p className="mt-2">{value}</p>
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