import { AnimatePresence, motion } from "framer-motion";

import CacheNode from "./CacheNode";

import type { CacheNode as CacheNodeType } from "../types/cache";

type CacheCanvasProps = {
  nodes: CacheNodeType[];
  onSelect: (node: CacheNodeType) => void;
  selectedKey?: string;
};

export default function CacheCanvas({
  nodes,
  onSelect,
  selectedKey,
}: CacheCanvasProps) {
  return (
    <div className="relative h-full">

      {/* Header */}

      <div className="mb-6 flex justify-between text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-secondary)]">

        <span>LRU</span>

        <span>MRU</span>

      </div>

      {/* Scrollable Canvas */}

      <div className="relative h-[320px] overflow-x-auto overflow-y-hidden">

        {/* Linked List Backbone */}

        <div className="absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 bg-[var(--border)]" />

        {/* Nodes */}

        <motion.div
          layout
          className="relative flex min-w-max items-center gap-20 px-20 py-10"
        >

          {nodes.length === 0 ? (

            <div className="w-full text-center text-[var(--text-secondary)]">

              <p className="text-lg">
                Cache is empty
              </p>

              <p className="mt-2 text-sm">
                Add an entry to begin visualization.
              </p>

            </div>

          ) : (

            <AnimatePresence mode="popLayout">

              {nodes.map((node) => (

                <motion.div
                  layout
                  key={node.key}
                  transition={{
                    layout: {
                      duration: 0.6,
                      type: "spring",
                      stiffness: 180,
                      damping: 18,
                    },
                  }}
                  className="relative flex flex-col items-center"
                >

                  {/* Vertical Connector */}

                  <div className="mb-5 h-8 w-[2px] bg-[var(--border)]" />

                  <CacheNode
                    keyName={node.key}
                    value={node.value}
                    ttl={
                      node.ttl_remaining === null
                        ? "∞"
                        : `${node.ttl_remaining}s`
                    }
                    selected={selectedKey === node.key}
                    onClick={() => onSelect(node)}
                  />

                </motion.div>

              ))}

            </AnimatePresence>

          )}

        </motion.div>

      </div>

    </div>
  );
}