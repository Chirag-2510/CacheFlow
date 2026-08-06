import type { TerminalLog } from "../types/cache";

type CacheTerminalProps = {
  logs: TerminalLog[];
};

export default function CacheTerminal({
  logs,
}: CacheTerminalProps) {
  if (logs.length === 0) {
    return (
      <div className="flex h-full items-center justify-center text-center font-mono">
        <div>
          <p className="text-lg text-white">
            Waiting for cache operations...
          </p>

          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Perform PUT, GET or DELETE to generate logs.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full space-y-3 overflow-y-auto pr-2 font-mono">

      {[...logs].reverse().map((log) => (

        <div
          key={log.id}
          className="rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] p-4 transition hover:border-blue-500"
        >

          <div className="mb-3 flex items-center justify-between">

            <span className="text-xs text-[var(--text-secondary)]">
              {log.time}
            </span>

            <span
              className={`rounded-full px-2 py-1 text-xs font-semibold ${
                log.operation === "PUT"
                  ? "bg-green-500/20 text-green-400"
                  : log.operation === "GET"
                  ? "bg-blue-500/20 text-blue-400"
                  : "bg-red-500/20 text-red-400"
              }`}
            >
              {log.operation}
            </span>

          </div>

          <p className="font-semibold text-white">
            {log.key}
          </p>

          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            {log.message}
          </p>

        </div>

      ))}

    </div>
  );
}