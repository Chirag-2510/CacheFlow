import CacheNode from "./CacheNode";

const mockNodes = [
  {
    key: "user1",
    value: "Chirag",
    ttl: "24 s",
  },
  {
    key: "user2",
    value: "Alex",
    ttl: "∞",
  },
  {
    key: "user3",
    value: "Bob",
    ttl: "12 s",
  },
];

export default function CacheCanvas() {
  return (
    <div className="canvas-grid flex h-full flex-col rounded-lg">

      <div className="mb-8 flex justify-between text-xs uppercase tracking-wider text-[var(--text-secondary)]">
        <span>HEAD (LRU)</span>

        <span>TAIL (MRU)</span>
      </div>

      <div className="flex flex-1 items-center justify-center gap-6">

        {mockNodes.map((node, index) => (
          <div
            key={node.key}
            className="flex items-center gap-6"
          >
            <CacheNode
              keyName={node.key}
              value={node.value}
              ttl={node.ttl}
            />

            {index !== mockNodes.length - 1 && (
              <div className="flex items-center">

                <div className="h-px w-10 bg-[var(--border)]" />

                <span className="mx-2 text-[var(--text-secondary)]">
                  ⇄
                </span>

                <div className="h-px w-10 bg-[var(--border)]" />

              </div>
            )}

          </div>
        ))}

      </div>

    </div>
  );
}