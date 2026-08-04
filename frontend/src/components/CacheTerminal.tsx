import type { TerminalLog } from "../types/cache";

type CacheTerminalProps = {
  logs: TerminalLog[];
};

export default function CacheTerminal({
  logs,
}: CacheTerminalProps) {

  if (logs.length === 0) {

    return (
      <div className="font-mono text-sm text-green-400">
        Waiting for cache operations...
      </div>
    );

  }

  return (

    <div className="space-y-2 overflow-y-auto font-mono text-sm">

      {logs.map((log) => (

        <div
          key={log.id}
          className="flex gap-3"
        >

          <span className="text-gray-500">
            {log.time}
          </span>

          <span className="w-16 text-blue-400">
            {log.operation}
          </span>

          <span className="w-24 text-yellow-400">
            {log.key}
          </span>

          <span className="text-green-400">
            {log.message}
          </span>

        </div>

      ))}

    </div>

  );
}