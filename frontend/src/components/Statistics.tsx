import type { CacheState } from "../types/cache";

type StatisticsProps = {
  stats: CacheState | null;
};

export default function Statistics({
  stats,
}: StatisticsProps) {
  if (!stats) {
    return (
      <div className="flex h-full items-center justify-center text-[var(--text-secondary)]">
        Loading...
      </div>
    );
  }

  return (
    <div className="space-y-4">

      <StatRow
        label="Hits"
        value={stats.hits}
      />

      <StatRow
        label="Misses"
        value={stats.misses}
      />

      <StatRow
        label="Hit Ratio"
        value={`${(
          (stats.hits /
            Math.max(1, stats.hits + stats.misses)) *
          100
        ).toFixed(1)}%`}
      />

      <StatRow
        label="Evictions"
        value={stats.evictions}
      />

      <StatRow
        label="Capacity"
        value={stats.capacity}
      />

      <StatRow
        label="Current Size"
        value={`${stats.size} / ${stats.capacity}`}
      />

    </div>
  );
}

type StatRowProps = {
  label: string;
  value: string | number;
};

function StatRow({
  label,
  value,
}: StatRowProps) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-[var(--border)] px-4 py-3">

      <span className="text-sm text-[var(--text-secondary)]">
        {label}
      </span>

      <span className="text-lg font-semibold">
        {value}
      </span>

    </div>
  );
}