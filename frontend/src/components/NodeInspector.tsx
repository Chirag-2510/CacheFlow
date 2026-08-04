import type { CacheNode } from "../types/cache";

type NodeInspectorProps = {
  node: CacheNode | null;
};

export default function NodeInspector({
  node,
}: NodeInspectorProps) {
  if (!node) {
    return (
      <div className="flex h-full items-center justify-center text-center text-[var(--text-secondary)]">
        <div>
          <p className="text-lg font-medium">
            No Node Selected
          </p>

          <p className="mt-2 text-sm">
            Click a cache node to inspect it.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      <div>
        <p className="text-xs uppercase tracking-widest text-[var(--text-secondary)]">
          Key
        </p>

        <p className="mt-1 rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] px-3 py-2 font-semibold">
          {node.key}
        </p>
      </div>

      <div>
        <p className="text-xs uppercase tracking-widest text-[var(--text-secondary)]">
          Value
        </p>

        <p className="mt-1 break-all rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] px-3 py-2">
          {node.value}
        </p>
      </div>

      <div>
        <p className="text-xs uppercase tracking-widest text-[var(--text-secondary)]">
          TTL
        </p>

        <p className="mt-1 rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] px-3 py-2">
          {node.ttl_remaining === null
            ? "∞ (No Expiration)"
            : `${node.ttl_remaining} seconds`}
        </p>
      </div>

      <div>
        <p className="text-xs uppercase tracking-widest text-[var(--text-secondary)]">
          Status
        </p>

        <div className="mt-1 inline-flex rounded-full bg-green-500/15 px-3 py-1 text-sm font-medium text-green-400">
          Selected
        </div>
      </div>

    </div>
  );
}