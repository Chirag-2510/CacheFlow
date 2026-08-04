import Header from "../components/header/Header";
import Panel from "../components/ui/Panel";
import CacheCanvas from "../components/CacheCanvas";

export default function Dashboard() {
  return (
    <main className="h-screen p-5">
      <div className="grid h-full grid-cols-12 grid-rows-[70px_1fr_220px] gap-4">

        <Panel className="col-span-12">
          <Header />
        </Panel>

        <Panel title="Cache Canvas" className="col-span-9">
            <CacheCanvas />
        </Panel>

        <Panel title="Node Inspector" className="col-span-3" />

        <Panel title="Operations" className="col-span-4" />

        <Panel title="Cache Terminal" className="col-span-5" />

        <Panel title="Statistics" className="col-span-3" />

      </div>
    </main>
  );
}