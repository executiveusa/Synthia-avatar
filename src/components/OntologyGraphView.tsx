"use client";
import { useEffect, useState } from "react";

interface OntologyNode {
  id: string;
  domain: "kupuri" | "personal" | "shared_guardrail";
  visibility: "public_visitor" | "owner_private";
  kind: string;
  title: string;
  summary: string;
  chapter_ref: string;
  metadata: Record<string, unknown>;
}

interface OntologyEdge {
  source: string;
  target: string;
  relation: string;
}

const DOMAIN_STYLE: Record<string, string> = {
  kupuri: "border-cyan-400/50 text-cyan-300",
  personal: "border-purple-400/50 text-purple-300",
  shared_guardrail: "border-amber-400/50 text-amber-300",
};

export default function OntologyGraphView({ dashboardCode }: { dashboardCode: string }) {
  const [nodes, setNodes] = useState<OntologyNode[]>([]);
  const [edges, setEdges] = useState<OntologyEdge[]>([]);
  const [filter, setFilter] = useState<"all" | "kupuri" | "personal" | "shared_guardrail">("all");
  const [selected, setSelected] = useState<OntologyNode | null>(null);

  useEffect(() => {
    fetch("/api/ontology?mode=owner", {
      headers: { "x-dashboard-code": dashboardCode },
    })
      .then((r) => r.json())
      .then((d) => {
        setNodes(d.nodes ?? []);
        setEdges(d.edges ?? []);
        if (d.nodes?.length) setSelected(d.nodes[0]);
      })
      .catch(() => {});
  }, [dashboardCode]);

  const visibleNodes = filter === "all" ? nodes : nodes.filter((n) => n.domain === filter);
  const selectedEdges = selected
    ? edges.filter((e) => e.source === selected.id || e.target === selected.id)
    : [];

  return (
    <section className="custom-bg rounded-lg p-6 w-full space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-foreground font-semibold tracking-wide">
            Grafo de Ontología SQLite · Alex ({nodes.length} nodos · {edges.length} relaciones)
          </h2>
          <p className="text-muted text-xs">
            Base de verdad separada por espacio (KUPURI vs. Personal) desde Documento_maestro_Alex_Instinct.md.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(["all", "kupuri", "personal", "shared_guardrail"] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setFilter(d)}
              className={`px-2.5 py-1 rounded text-[11px] border transition-colors ${
                filter === d
                  ? "border-accent text-accent bg-accent/10"
                  : "border-accent/20 text-muted hover:border-accent/50"
              }`}
            >
              {d === "all" ? "Todos" : d === "kupuri" ? "KUPURI" : d === "personal" ? "Personal" : "Guardrails"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[340px] overflow-y-auto pr-1">
        {visibleNodes.map((n) => (
          <button
            key={n.id}
            type="button"
            onClick={() => setSelected(n)}
            className={`text-left p-3 rounded border transition-all ${
              selected?.id === n.id
                ? "border-accent bg-accent/10"
                : "border-accent/15 bg-background/40 hover:border-accent/40"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${DOMAIN_STYLE[n.domain]}`}>
                {n.domain}
              </span>
              <span className="text-[10px] font-mono text-muted">{n.chapter_ref}</span>
            </div>
            <p className="mt-1.5 text-xs font-semibold text-foreground">{n.title}</p>
            <p className="mt-1 text-[11px] text-muted line-clamp-2">{n.summary}</p>
          </button>
        ))}
      </div>

      {selected && (
        <div className="rounded border border-accent/30 bg-background/60 p-4 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] text-accent">{selected.id}</span>
            <span className="font-mono text-[10px] text-muted">
              visibility: {selected.visibility} · {selected.chapter_ref}
            </span>
          </div>
          <p className="text-sm font-semibold text-foreground">{selected.title}</p>
          <p className="text-xs text-muted leading-relaxed">{selected.summary}</p>
          {selectedEdges.length > 0 && (
            <div className="pt-2 border-t border-accent/15 space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted">Conexiones del grafo:</p>
              {selectedEdges.map((e, i) => (
                <p key={i} className="font-mono text-[10px] text-foreground/85">
                  {e.source} —[{e.relation}]→ {e.target}
                </p>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
