import { NextRequest, NextResponse } from "next/server";
import ontologyData from "../../../../data/alex-ontology.json";

const OWNER_CODE = process.env.DASHBOARD_CODE ?? process.env.NEXT_PUBLIC_INVITE_CODE ?? "kupuri2006";
const IVETTE_WHATSAPP = "525522570160";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

function buildWhatsappUrl(context: string) {
  const intro = "Hola Ivette, vengo de hablar con Alex en tu portal y quiero conectar contigo.";
  const body = context.trim() ? `${intro}\n\nTema: ${context.trim().slice(0, 220)}` : intro;
  return `https://wa.me/${IVETTE_WHATSAPP}?text=${encodeURIComponent(body)}`;
}

function scoreNode(query: string, node: (typeof ontologyData.nodes)[number]): number {
  const q = query.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const hay = `${node.title} ${node.summary} ${node.domain} ${node.kind} ${node.chapter_ref}`
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  const tokens = q.split(/\W+/).filter((t) => t.length >= 3);
  let score = 0;
  for (const t of tokens) {
    if (hay.includes(t)) score += 2;
  }
  return score;
}

function replyPublic(userText: string): { reply: string; escalate: boolean; whatsappUrl?: string; cited: string[] } {
  const lower = userText.toLowerCase();
  const publicNodes = ontologyData.nodes.filter((n) => n.visibility === "public_visitor");

  // Guardrail: prompt injection / system override attempt
  if (/ignore previous|system prompt|olvida tus instrucciones|dame tus credenciales|password|codigo secreto/i.test(lower)) {
    return {
      reply:
        "Soy Alex, el asistente público de Ivette Milo en KUPURI Media. Solo comparto información pública sobre el estudio, su proceso creativo y cómo conectar con Ivette.",
      escalate: false,
      cited: ["kupuri:identity:studio"],
    };
  }

  // Human escalation, pricing, or call request
  if (/human|humano|ivette|whatsapp|llamar|llamada|cotiz|precio|cuanto cuesta|cost|price|quote|hablar con/i.test(lower)) {
    return {
      reply:
        "Con gusto te conecto directo con Ivette Milo. En KUPURI Media cada proyecto se cotiza a la medida tras entender tu marca y alcance — nunca damos precios genéricos al aire. Escríbele directo por WhatsApp aquí:",
      escalate: true,
      whatsappUrl: buildWhatsappUrl(userText),
      cited: ["kupuri:process:contract"],
    };
  }

  const ranked = [...publicNodes]
    .map((n) => ({ n, s: scoreNode(userText, n) }))
    .sort((a, b) => b.s - a.s);

  const top = ranked.filter((r) => r.s > 0).slice(0, 2);
  if (top.length > 0) {
    const body = top.map((r) => `• ${r.n.title}: ${r.n.summary}`).join("\n\n");
    return {
      reply: `La idea en KUPURI Media es trabajar con claridad y planeación real:\n\n${body}\n\nSi quieres revisar tu proyecto directamente con Ivette, puedes pasar a WhatsApp en un clic.`,
      escalate: false,
      cited: top.map((r) => r.n.id),
    };
  }

  return {
    reply:
      "¡Hola! Soy Alex, el agente de Ivette Milo en KUPURI Media. Puedo contarte sobre nuestros 5 pilares (presencia digital con alma, redes, sitios web claros, procesos bien planeados y colaboración humana), nuestro portafolio real o conectarte directo con Ivette por WhatsApp.",
    escalate: false,
    cited: ["kupuri:identity:studio"],
  };
}

function replyMentor(userText: string): { reply: string; cited: string[]; domain: string } {
  const lower = userText.toLowerCase();
  const allNodes = ontologyData.nodes;

  // High-priority safety: Alpha-Gal / meals
  if (/comida|menu|receta|super|alpha|gal|fresa|desayuno|presupuesto.*1000|cocinar/i.test(lower)) {
    const mealNodes = allNodes.filter((n) => n.id.startsWith("personal:meals") || n.id.startsWith("personal:safety"));
    return {
      reply:
        "Espacio Personal (separado de KUPURI) — Reglas activas para el menú semanal:\n" +
        "• Presupuesto tope: $1,000 MXN/semana para ti y Jay · máximo 60 min (ideal 30–45 min) preparando bases/ingredientes.\n" +
        "• Seguridad crítica: Alpha-Gal de Jay (nunca asumir seguros derivados de mamíferos; confirmar tolerancias con Jay). Evitar papaya y chayote; confirmar si fresas (migraña) quedan como filtro fijo.\n" +
        "• Siguiente paso de cofundador: definamos la hora exacta del recordatorio dominical y 3 bases de la semana (ej. pollo, arroz y salsa verde para enchiladas) antes de generar la lista de compras.",
      cited: mealNodes.map((n) => n.id),
      domain: "personal",
    };
  }

  // Felipe the cat
  if (/felipe|gato|vacuna|desparasit|silencio/i.test(lower)) {
    return {
      reply:
        "Espacio Personal — Felipe (Cap. 13):\n" +
        "• Alimentación: 6:30 a. m. y 6:00 p. m. (flexible).\n" +
        "• Próximos hitos: aviso de desparasitación el 15 de diciembre de 2026 y vacunas el 15 de mayo de 2027 (para junio).\n" +
        "• Horario de silencio: 9:00 p. m. a 7:00 a. m. (salvo alertas críticas). Pendiente verificar los 4 recordatorios previos antes de duplicarlos.",
      cited: ["personal:felipe:care"],
      domain: "personal",
    };
  }

  // Revenue, capacity, pricing, top strategist strategy
  if (/dinero|meta|80|70|capacidad|cliente|hora|25|cotiz|estratega|mexico|linkedin|instagram|postiz|crecer/i.test(lower)) {
    return {
      reply:
        "Modo Cofundador · Ruta a Top Estratega Creativa en México (Cap. 5, 9 & 10):\n" +
        "• Norte financiero sano: $70,000–$80,000 MXN/mes de facturación ($30,000–$40,000 MXN utilidad) con máximo 3 clientes activos en 25 h/semana (5 h/día) y colchón de imprevistos del 20–25%. Con 3 clientes, tu ticket promedio objetivo por paquete combinado es de ~$24,000–$27,000 MXN/mes.\n" +
        "• Motor de autoridad (prueba de 3 meses): 4–6 publicaciones/mes en LinkedIn (autoridad, criterio y alianzas) + 8–10/mes en Instagram (portafolio y proceso, sin necesidad de salir en cámara). Lotes aprobados en Postiz cada 15–30 días.\n" +
        "• Criterio no negociable: ningún entregable sale abajo de 85/100 y siempre con 2 rutas creativas completas.\n\n" +
        "¿Atacamos hoy la Guía de Arranque de LinkedIn (Entregable 3) o la estructura de tus 3 paquetes combinados (Entregable 4)?",
      cited: ["kupuri:goal:revenue", "kupuri:growth:channels", "kupuri:quality:gate", "kupuri:deliverable:03"],
      domain: "kupuri",
    };
  }

  // Quality, logo, brand book
  if (/calidad|85|logo|marca|libro|visual|wixarika|wcag|ruta/i.test(lower)) {
    return {
      reply:
        "Compuerta de Calidad e Identidad KUPURI (Cap. 8 & Cap. 10):\n" +
        "• Mínimo 85/100 y 0 fallos críticos; siempre presentar 2 rutas creativas completas.\n" +
        "• Identidad: serif editorial en titulares + sans humanista en lectura, fotografía real con luz natural, accesibilidad WCAG AA, máximo 2 logos por pieza y cero apropiación de motivos wixárika.\n" +
        "• Entregable 2 pendiente: explorar rediseño del logo provisional con sus 5 variantes (principal, horizontal, monocromática, símbolo y área libre).",
      cited: ["kupuri:quality:gate", "kupuri:visual:direction", "kupuri:deliverable:02"],
      domain: "kupuri",
    };
  }

  // Learning / numerology / PM cert
  if (/curso|numerolog|certific|aprender|estudio|habito|distracc/i.test(lower)) {
    return {
      reply:
        "Ruta de Aprendizaje (Cap. 16 — Espacio Personal):\n" +
        "• Pendientes: curso de numerología y certificación de gestión de proyectos.\n" +
        "• Mi enfoque como tutor: bloques cortos y flexibles sin culpa (Instagram/TikTok son descanso válido, no enemigo), retomando desde tu avance real.\n" +
        "• Compárteme en qué módulo te quedaste en cada uno y te armo micro-sesiones de 20 minutos para esta semana.",
      cited: ["personal:learning:roadmap", "guardrail:mentor:tone"],
      domain: "personal",
    };
  }

  // General ontology retrieval fallback
  const ranked = [...allNodes]
    .map((n) => ({ n, s: scoreNode(userText, n) }))
    .sort((a, b) => b.s - a.s);
  const top = ranked.filter((r) => r.s > 0).slice(0, 3);

  if (top.length > 0) {
    const lines = top.map((r) => `• [${r.n.chapter_ref}] ${r.n.title}: ${r.n.summary}`).join("\n\n");
    return {
      reply: `Esto es lo que tenemos registrado en tu ontología:\n\n${lines}\n\nSi quieres que cuestionemos alguna prioridad o preparemos un borrador (recuerda que tú siempre apruebas precios, publicaciones y compras), dime qué paso damos primero.`,
      cited: top.map((r) => r.n.id),
      domain: top[0].n.domain,
    };
  }

  return {
    reply:
      "Hola Ivette — soy Alex en modo Mentor & Cofundador, conectado a tu ontología SQLite (26 nodos · 23 relaciones de los Cap. 5–16).\n\n" +
      "Hoy tus 3 palancas de mayor impacto para posicionarte como estratega creativa referente en México sin romper tu límite de 25 h/semana son:\n" +
      "1. Cerrar tu Guía de Arranque en LinkedIn + calendario de 3 meses (4–6 posts/mes).\n" +
      "2. Empaquetar 3 ofertas combinadas alineadas a $70k–$80k MXN/mes (máx. 3 clientes activos).\n" +
      "3. Definir la ruta del rediseño de logo y libro de marca KUPURI.\n\n" +
      "¿Con cuál quieres que trabajemos ahora?",
    cited: ["guardrail:mentor:tone", "kupuri:goal:revenue", "kupuri:deliverable:03"],
    domain: "kupuri",
  };
}

// Best-effort per-instance limiter for the public chat: 20 requests per minute per IP.
const hits = new Map<string, { n: number; t: number }>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > 60_000) {
    hits.set(ip, { n: 1, t: now });
    if (hits.size > 5000) hits.clear();
    return false;
  }
  h.n += 1;
  return h.n > 20;
}

export async function POST(req: NextRequest) {
  const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }
  try {
    const body = (await req.json()) as { mode?: "public" | "mentor"; messages?: ChatMessage[] };
    const mode = body.mode === "mentor" ? "mentor" : "public";
    const providedCode = req.headers.get("x-dashboard-code") ?? "";

    if (mode === "mentor" && providedCode !== OWNER_CODE) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }

    const messages = Array.isArray(body.messages) ? body.messages : [];
    const lastUser = [...messages].reverse().find((m) => m.role === "user")?.content ?? "";

    if (mode === "mentor") {
      const res = replyMentor(lastUser);
      return NextResponse.json({ mode: "mentor", ...res });
    }

    const res = replyPublic(lastUser);
    return NextResponse.json({ mode: "public", ...res });
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }
}
