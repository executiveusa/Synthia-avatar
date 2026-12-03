import { NextRequest, NextResponse } from "next/server";
import ontologyData from "../../../../data/alex-ontology.json";

const OWNER_CODE = process.env.DASHBOARD_CODE ?? process.env.NEXT_PUBLIC_INVITE_CODE ?? "";

export async function GET(req: NextRequest) {
  const mode = req.nextUrl.searchParams.get("mode") ?? "public";
  const providedCode = req.headers.get("x-dashboard-code") ?? "";
  const isOwner = mode === "owner" && OWNER_CODE !== "" && providedCode === OWNER_CODE;

  if (mode === "owner" && !isOwner) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const nodes = isOwner
    ? ontologyData.nodes
    : ontologyData.nodes.filter((n) => n.visibility === "public_visitor");

  const allowedIds = new Set(nodes.map((n) => n.id));
  const edges = ontologyData.edges.filter(
    (e) => allowedIds.has(e.source) && allowedIds.has(e.target),
  );

  return NextResponse.json({
    schema_version: ontologyData.schema_version,
    source_document: ontologyData.source_document,
    mode: isOwner ? "owner" : "public",
    counts: {
      nodes: nodes.length,
      edges: edges.length,
    },
    nodes,
    edges,
  });
}
