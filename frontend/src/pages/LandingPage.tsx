import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#09090B] text-white">
      {/* Background Grid */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "52px 52px",
        }}
      />

      {/* Soft Glow */}
      <div className="absolute left-1/2 top-[-250px] h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[170px]" />

      {/* Navbar */}
      <header className="relative z-20">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-8">
          <div className="text-xl font-semibold tracking-tight">
            CacheFlow
          </div>

          <nav className="flex items-center gap-8 text-sm text-zinc-400">
            <a
              href="#"
              className="transition hover:text-white"
            >
              Documentation
            </a>

            <a
              href="#"
              className="transition hover:text-white"
            >
              GitHub ↗
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-80px)] max-w-4xl flex-col items-center justify-center px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-full border border-zinc-800 bg-zinc-900/70 px-4 py-2 text-sm text-zinc-400"
        >
          Developer Tool • Open Source
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-10 text-5xl font-bold leading-tight tracking-tight md:text-7xl"
        >
          Understand
          <br />
          Caching.
          <br />
          <span className="text-blue-400">Visually.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400"
        >
          See every <span className="text-white">PUT</span>,
          <span className="text-white"> GET</span> and
          <span className="text-white"> DELETE</span> happen in
          real time.

          Learn how cache algorithms work by interacting with
          them—not just reading about them.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={() => navigate("/visualizer")}
            className="group flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3 text-sm font-medium transition-all hover:bg-blue-500"
          >
            Open Visualizer

            <ArrowRight
              size={18}
              className="transition group-hover:translate-x-1"
            />
          </button>

          <button
            className="rounded-xl border border-zinc-800 px-7 py-3 text-sm text-zinc-300 transition hover:bg-zinc-900 hover:border-zinc-700"
          >
            View Source
          </button>
        </motion.div>

        {/* Preview Placeholder */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-24 w-full"
        >
          <div className="rounded-3xl border border-zinc-800 bg-zinc-950/60 p-10">
            <div className="mb-8 flex justify-between text-xs uppercase tracking-[0.3em] text-zinc-500">
              <span>LRU</span>
              <span>MRU</span>
            </div>

            <div className="relative h-40">
              <div className="absolute left-0 right-0 top-1/2 h-px bg-zinc-800" />

              <div className="relative flex h-full items-center justify-center gap-16">
                {["user1", "user2", "user3"].map((key) => (
                  <div
                    key={key}
                    className="relative"
                  >
                    <div className="absolute left-1/2 top-[-28px] h-7 w-px -translate-x-1/2 bg-zinc-700" />

                    <div className="w-36 rounded-xl border border-zinc-800 bg-[#111318] p-4">
                      <p className="font-semibold">{key}</p>

                      <p className="mt-3 text-sm text-zinc-500">
                        Cache Entry
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-8 text-center text-sm text-zinc-500">
              Live preview coming in the next sprint.
            </p>
          </div>
        </motion.div>
      </section>
    </main>
  );
}