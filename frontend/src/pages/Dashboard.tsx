import { useCache } from "../hooks/useCache";
import Header from "../components/header/Header";
import Panel from "../components/ui/Panel";
import CacheCanvas from "../components/CacheCanvas";
import CacheTerminal from "../components/CacheTerminal";
import NodeInspector from "../components/NodeInspector";
import Operations from "../components/Operations";
import Statistics from "../components/Statistics";

export default function Dashboard() {
  const { cacheState } = useCache();
  console.log(cacheState);
   
  return (
    <main className="h-screen p-5">
      <div className="grid h-full grid-cols-12 grid-rows-[70px_1fr_220px] gap-4">

        <Panel className="col-span-12">
          <Header />
        </Panel>

        <Panel title="Cache Canvas" className="col-span-9">
            <CacheCanvas
                nodes={cacheState?.order ?? []}
            />
        </Panel>

        <Panel title="Node Inspector" className="col-span-3">
            <NodeInspector />
        </Panel>

        <Panel title="Operations" className="col-span-4">
            <Operations />
        </Panel>

        <Panel title="Cache Terminal" className="col-span-5">
            <CacheTerminal />
        </Panel>

        <Panel title="Statistics" className="col-span-3">
            <Statistics />
        </Panel>

      </div>
    </main>
  );
}