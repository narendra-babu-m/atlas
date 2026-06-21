import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <header className="mb-10">
        <p className="text-atlas-dim text-sm uppercase tracking-widest">Atlas v0.1 · preview</p>
        <h1 className="mt-2 text-5xl font-semibold leading-tight">
          A graph of careers, <br />
          <span className="text-atlas-accent">anchored in foundations</span>,<br />
          owned by humans.
        </h1>
      </header>

      <section className="space-y-5 text-atlas-text/90 leading-relaxed">
        <p>
          Atlas shows every career as a node in a graph, every skill as a
          foundation that unlocks many of them, and every edge as the exact
          gap between where you stand and where you want to go.
        </p>
        <p className="text-atlas-dim">
          roadmap.sh did this for tech. Atlas does it for every career.
          Rooted in India, branching to the world.
        </p>
      </section>

      <div className="mt-10 flex gap-3">
        <Link
          href="/graph"
          className="rounded-md bg-atlas-accent px-5 py-3 font-medium text-atlas-ink hover:opacity-90 transition"
        >
          See the graph →
        </Link>
        <a
          href="https://github.com/narendra-babu-m/atlas"
          className="rounded-md border border-atlas-line px-5 py-3 font-medium hover:border-atlas-accent transition"
        >
          Read the manifesto
        </a>
      </div>

      <section className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Pillar
          title="The edge is the product"
          body="Every connection carries time, money, age window, success rate, and what to do if you fall short. Other sites hide this. Atlas writes it on the wire."
        />
        <Pillar
          title="Graph, not tree"
          body="One foundation skill unlocks many careers. Atlas renders the real shape of compounding, not a single linear path."
        />
        <Pillar
          title="Free, forever"
          body="The map stays free. We monetise tools and connections built around it, never the truth itself."
        />
        <Pillar
          title="One named human per career"
          body="Wikipedia-grade governance. Every career node has a verified practitioner with a last-reviewed date."
        />
      </section>

      <footer className="mt-20 border-t border-atlas-line pt-6 text-sm text-atlas-dim">
        <p>
          v0.1 preview · 12 seed careers · 5-layer schema ·{" "}
          <a className="underline hover:text-atlas-accent" href="https://github.com/narendra-babu-m/atlas">
            contribute on GitHub
          </a>
        </p>
      </footer>
    </main>
  );
}

function Pillar({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-lg border border-atlas-line bg-atlas-surface p-5">
      <h3 className="font-medium text-atlas-text">{title}</h3>
      <p className="mt-2 text-sm text-atlas-dim leading-relaxed">{body}</p>
    </div>
  );
}
