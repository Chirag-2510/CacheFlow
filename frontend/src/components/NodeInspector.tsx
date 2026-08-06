import type { SelectedNode } from "../types/cache";

type NodeInspectorProps = {
  node: SelectedNode | null;
};

export default function NodeInspector({
  node,
}: NodeInspectorProps) {
  if (!node) {
    return (
      <div className="flex h-full items-center justify-center text-center">
        <div>
          <p className="text-lg font-semibold">
            No Node Selected
          </p>

          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Click any cache node to inspect it.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <InfoRow
        label="Key"
        value={node.key}
      />

      <InfoRow
        label="Value"
        value={node.value}
      />

      <InfoRow
        label="TTL"
        value={
          node.ttl_remaining === null
            ? "∞"
            : `${node.ttl_remaining}s`
        }
      />
    </div>
  );
}

type InfoRowProps = {
  label: string;
  value: string;
};

function InfoRow({
  label,
  value,
}: InfoRowProps) {
  return (
    <div>
      <p className="text-xs uppercase tracking-widest text-[var(--text-secondary)]">
        {label}
      </p>

      <p className="mt-1 break-all text-lg font-semibold">
        {value}
      </p>
    </div>
  );
}