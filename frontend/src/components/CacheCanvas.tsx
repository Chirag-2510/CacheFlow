import CacheNode from "./CacheNode";

import type { CacheNode as CacheNodeType } from "../types/cache";

type CacheCanvasProps = {
  nodes: CacheNodeType[];
};

export default function CacheCanvas({ nodes }: CacheCanvasProps) {
  return (
    <div className="canvas-grid flex h-full flex-col rounded-lg">
      <div className="mb-8 flex justify-between text-xs uppercase tracking-wider text-[var(--text-secondary)]">
        <span>HEAD (LRU)</span>

        <span>TAIL (MRU)</span>
      </div>

      <div className="flex flex-1 items-center justify-center gap-6">
        {nodes.length === 0 ? (
          <div className="text-center text-[var(--text-secondary)]">
            <p className="text-lg">Cache is empty</p>
            <p className="mt-2 text-sm">
              Add an entry to see the linked list.
            </p>
          </div>
        ) : (
          nodes.map((node, index) => (
            <div
              key={node.key}
              className="flex items-center gap-6"
            >
              <CacheNode
                keyName={node.key}
                value={node.value}
                ttl={
                  node.ttl_remaining === null
                    ? "∞"
                    : `${node.ttl_remaining} s`
                }
              />

              {index !== nodes.length - 1 && (
                <div className="flex items-center">
                  <div className="h-px w-10 bg-[var(--border)]" />

                  <span className="mx-2 text-[var(--text-secondary)]">
                    ⇄
                  </span>

                  <div className="h-px w-10 bg-[var(--border)]" />
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}