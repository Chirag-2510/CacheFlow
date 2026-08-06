import { motion } from "framer-motion";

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
    <motion.div
      layout
      layoutId={keyName}
      initial={{
        opacity: 0,
        scale: 0.8,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: selected ? [1, 1.08, 1] : 1,
      }}
      exit={{
        opacity: 0,
        scale: 0.8,
        y: -20,
      }}
      transition={{
        layout: {
          duration: 0.6,
          type: "spring",
          stiffness: 180,
          damping: 18,
        },
        scale: {
          duration: 0.4,
        },
      }}
      onClick={onClick}
      className={`
        w-56
        cursor-pointer
        overflow-hidden
        rounded-xl
        border
        bg-[var(--bg-primary)]
        transition-colors

        ${
          selected
            ? "border-blue-500 shadow-[0_0_25px_rgba(59,130,246,0.45)]"
            : "border-[var(--border)] hover:border-blue-500"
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
    </motion.div>
  );
}