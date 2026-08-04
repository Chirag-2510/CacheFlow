import Badge from "../ui/Badge";

export default function Header() {
  return (
    <header className="flex h-full items-center justify-between">

      <div className="flex items-center gap-3">

        <div className="h-3 w-3 rounded-full bg-green-500" />

        <h1 className="text-lg font-semibold">
          CacheFlow
        </h1>

      </div>

      <div className="flex gap-3">

        <Badge>LRU</Badge>

        <Badge>Capacity: 3 / 3</Badge>

        <Badge>Running</Badge>

      </div>

    </header>
  );
}