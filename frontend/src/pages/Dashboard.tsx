import Panel from "../components/ui/Panel";

export default function Dashboard() {
    return (
        <main className="h-screen p-6 bg-[var(--bg-primary)]">
            <div className="grid h-full gap-4 grid-cols-12 grid-rows-[70px_1fr_220px]">

                {/* Header */}
                <Panel className="col-span-12">
                    Header
                </Panel>

                {/* Cache Canvas */}
                <Panel className="col-span-9">
                    Cache Canvas
                </Panel>

                {/* Inspector */}
                <Panel className="col-span-3">
                    Node Inspector
                </Panel>

                {/* Operations */}
                <Panel className="col-span-4">
                    Operations
                </Panel>

                {/* Terminal */}
                <Panel className="col-span-5">
                    Cache Terminal
                </Panel>

                {/* Statistics */}
                <Panel className="col-span-3">
                    Statistics
                </Panel>

            </div>
        </main>
    );
}