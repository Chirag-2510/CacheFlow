import { useEffect, useState } from "react";
import type { CacheEvent } from "../types/events";

import type {
  CacheState,
  CacheNode,
  TerminalLog,
} from "../types/cache";

import {
  getCacheState,
  putCache,
  getCache,
  deleteCache,
} from "../services/cacheApi";

export function useCache() {
  const [cacheState, setCacheState] = useState<CacheState | null>(null);

  const [selectedNode, setSelectedNode] = useState<CacheNode | null>(null);

  const [logs, setLogs] = useState<TerminalLog[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [lastEvent, setLastEvent] = useState<CacheEvent | null>(null);

  async function refresh() {
    try {
      setLoading(true);

      const data = await getCacheState();

      setCacheState(data);

      // Keep selection valid after refresh
      if (selectedNode) {
        const updatedNode =
          data.order.find((node) => node.key === selectedNode.key) ?? null;

        setSelectedNode(updatedNode);
      }

      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to connect to backend.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  function addLog(
    operation: string,
    key: string,
    message: string
  ) {
    const time = new Date().toLocaleTimeString();

    setLogs((prev) => [
      {
        id: Date.now(),
        time,
        operation,
        key,
        message,
      },
      ...prev,
    ]);
  }

  function selectNode(node: CacheNode) {
    setSelectedNode(node);
  }

 async function put(
  key: string,
  value: string,
  ttl?: number
) {
  await putCache({
    key,
    value,
    ttl,
  });

  addLog(
    "PUT",
    key,
    "Inserted successfully."
  );

  setLastEvent({
    id: Date.now(),
    operation: "PUT",
    key,
    timestamp: Date.now(),
  });

  await refresh();
}

  async function get(key: string) {
  const data = await getCache(key);

  addLog(
    "GET",
    key,
    "Cache hit."
  );

  setLastEvent({
    id: Date.now(),
    operation: "GET",
    key,
    timestamp: Date.now(),
  });

  await refresh();

  return data;
}

  async function remove(key: string) {
  await deleteCache(key);

  addLog(
    "DELETE",
    key,
    "Removed successfully."
  );

  setLastEvent({
    id: Date.now(),
    operation: "DELETE",
    key,
    timestamp: Date.now(),
  });

  await refresh();
}

  function clearLogs() {
    setLogs([]);
  }

  return {
    cacheState,

    selectedNode,

    logs,

    loading,

    error,

    lastEvent,

    refresh,

    put,

    get,

    remove,

    selectNode,

    clearLogs,
  };
}