import { useEffect, useState } from "react";

import Header from "../components/header/Header";
import Panel from "../components/ui/Panel";
import OperationBanner from "../components/OperationBanner";
import CacheCanvas from "../components/CacheCanvas";
import Operations from "../components/Operations";
import Statistics from "../components/Statistics";
import NodeInspector from "../components/NodeInspector";
import CacheTerminal from "../components/CacheTerminal";

import { useCache } from "../hooks/useCache";

import type { SelectedNode } from "../types/cache";

export default function Dashboard() {
  const {
    cacheState,
    logs,
    lastEvent,
    put,
    get,
    remove,
  } = useCache();

  const [selectedNode, setSelectedNode] =
    useState<SelectedNode | null>(null);

  useEffect(() => {
    if (cacheState) {
      console.log(cacheState);
    }
  }, [cacheState]);

  return (
    <main className="h-screen p-5">
      <OperationBanner event={lastEvent} />
      <div className="grid h-full grid-cols-12 grid-rows-[70px_1fr_220px] gap-4">

        {/* Header */}

        <Panel className="col-span-12">
          <Header />
        </Panel>

        {/* Cache Canvas */}

        <Panel
          title="Cache Canvas"
          className="col-span-9"
        >
          <CacheCanvas
            nodes={cacheState?.order ?? []}
            selectedKey={selectedNode?.key}
            onSelect={(node) => setSelectedNode(node)}
          />
        </Panel>

        {/* Inspector */}

        <Panel
          title="Node Inspector"
          className="col-span-3"
        >
          <NodeInspector
            node={selectedNode}
          />
        </Panel>

        {/* Operations */}

        <Panel
          title="Operations"
          className="col-span-4"
        >
          <Operations
            onPut={put}
            onGet={async (key) => {
              try {
                await get(key);
              } catch {}
            }}
            onDelete={async (key) => {
              try {
                await remove(key);
              } catch {}
            }}
          />
        </Panel>

        {/* Terminal */}

        <Panel
          title="Cache Terminal"
          className="col-span-5"
        >
          <CacheTerminal
            logs={logs}
          />
        </Panel>

        {/* Statistics */}

        <Panel
          title="Statistics"
          className="col-span-3"
        >
          <Statistics
            stats={cacheState}
          />
        </Panel>

      </div>
    </main>
  );
}