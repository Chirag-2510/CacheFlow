import { motion, AnimatePresence } from "framer-motion";
import type { CacheEvent } from "../types/events";

type Props = {
  event: CacheEvent | null;
};

export default function OperationBanner({ event }: Props) {
  if (!event) return null;

  const colors = {
    PUT: "border-green-500 bg-green-500/10 text-green-400",
    GET: "border-blue-500 bg-blue-500/10 text-blue-400",
    DELETE: "border-red-500 bg-red-500/10 text-red-400",
  };

  const messages = {
    PUT: "Inserted successfully into the cache.",
    GET: "Cache hit. Node moved to MRU.",
    DELETE: "Node removed from cache.",
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={event.id}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className={`
fixed
top-6
left-1/2
z-50
w-[520px]
max-w-[90vw]
-translate-x-1/2
rounded-xl
border
px-5
py-4
shadow-2xl
backdrop-blur
${colors[event.operation]}
`}
      >
        <h3 className="font-semibold">
          {event.operation} ({event.key})
        </h3>

        <p className="mt-1 text-sm">
          {messages[event.operation]}
        </p>
      </motion.div>
    </AnimatePresence>
  );
}