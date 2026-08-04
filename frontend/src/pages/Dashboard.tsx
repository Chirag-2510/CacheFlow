import { useEffect } from "react";

import Header from "../components/header/Header";

import Panel from "../components/ui/Panel";

import CacheCanvas from "../components/CacheCanvas";
import Operations from "../components/Operations";
import Statistics from "../components/Statistics";
import NodeInspector from "../components/NodeInspector";
import CacheTerminal from "../components/CacheTerminal";

import { useCache } from "../hooks/useCache";

export default function Dashboard() {

  const {

    cacheState,

    selectedNode,

    selectNode,

    logs,

    put,

    get,

    remove,

  } = useCache();

  useEffect(() => {

    if (cacheState) {

      console.log(cacheState);

    }

  }, [cacheState]);

  return (

    <main className="h-screen p-5">

      <div className="grid h-full grid-cols-12 grid-rows-[70px_1fr_220px] gap-4">

        <Panel className="col-span-12">

          <Header />

        </Panel>

        <Panel
          title="Cache Canvas"
          className="col-span-9"
        >

          <CacheCanvas

            nodes={cacheState?.order ?? []}

            selectedKey={selectedNode?.key}

            onSelect={selectNode}

          />

        </Panel>

        <Panel
          title="Node Inspector"
          className="col-span-3"
        >

          <NodeInspector
            node={selectedNode}
          />

        </Panel>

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

        <Panel
          title="Cache Terminal"
          className="col-span-5"
        >

          <CacheTerminal
            logs={logs}
          />

        </Panel>

        <Panel
          title="Statistics"
          className="col-span-3"
        >

          <Statistics />

        </Panel>

      </div>

    </main>

  );
}