"use client";
import { useState } from "react";
import { MessageCircle, Send, Sparkles, X } from "lucide-react";

interface Msg {
  role: "user" | "assistant";
  content: string;
  whatsappUrl?: string;
  cited?: string[];
}

interface Props {
  mode: "public" | "mentor";
  dashboardCode?: string;
}

const PUBLIC_CHIPS = [
  "¿Qué hace KUPURI Media?",
  "¿Cómo es su proceso creativo?",
  "Quiero hablar con Ivette por WhatsApp",
];

const MENTOR_CHIPS = [
  "Ruta a $80k MXN / 3 clientes y LinkedIn",
  "Compuerta de calidad 85/100 y logo",
  "Menú semanal seguro (Alpha-Gal)",
  "Recordatorios de Felipe",
  "Retomar numerología y certificación PM",
];

export default function AgentChatDrawer({ mode, dashboardCode }: Props) {
  const isMentor = mode === "mentor";
  const [open, setOpen] = useState(isMentor);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content: isMentor
        ? "Hola Ivette — soy Alex en modo Mentor & Cofundador, conectado a tu ontología SQLite (Cap. 5–16). ¿Qué decisión, entregable o prioridad revisamos hoy?"
        : "¡Hola! Soy Alex, el agente personal de Ivette Milo en KUPURI Media. Pregúntame sobre el estudio, nuestro proceso o te paso directo con Ivette por WhatsApp.",
    },
  ]);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    const nextMsgs: Msg[] = [...messages, { role: "user", content: trimmed }];
    setMessages(nextMsgs);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/agent-chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(dashboardCode ? { "x-dashboard-code": dashboardCode } : {}),
        },
        body: JSON.stringify({
          mode,
          messages: nextMsgs.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply || "No pude procesar tu mensaje en este momento.",
          whatsappUrl: data.whatsappUrl,
          cited: data.cited,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Hubo un error de conexión. Intenta de nuevo." },
      ]);
    } finally {
      setBusy(false);
    }
  };

  const panel = (
    <div
      className={
        isMentor
          ? "custom-bg rounded-lg border border-accent/30 w-full flex flex-col overflow-hidden"
          : "fixed bottom-5 right-5 z-50 w-[min(92vw,390px)] max-h-[78vh] rounded-lg border border-accent/40 bg-background/95 backdrop-blur-md shadow-2xl flex flex-col overflow-hidden"
      }
    >
      <div className="flex items-center justify-between gap-2 border-b border-accent/20 px-4 py-3 bg-background/80">
        <div className="flex items-center gap-2 min-w-0">
          <Sparkles className="w-4 h-4 text-accent shrink-0" />
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-wider text-accent uppercase truncate">
              {isMentor ? "Alex · Mentor & Cofundador (SQLite)" : "Alex · Agente de Ivette Milo"}
            </p>
            <p className="text-[10px] text-muted truncate">
              {isMentor ? "Espacio privado · Cap. 5–16 activos" : "KUPURI Media · Escalación directa a WhatsApp"}
            </p>
          </div>
        </div>
        {!isMentor && (
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Cerrar chat de Alex"
            className="p-1.5 text-muted hover:text-accent transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className={`flex-1 overflow-y-auto p-4 space-y-3 ${isMentor ? "max-h-[420px]" : "max-h-[46vh]"}`}>
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
          >
            <div
              className={`max-w-[88%] rounded-md px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                m.role === "user"
                  ? "bg-accent/20 border border-accent/40 text-foreground"
                  : "bg-background/70 border border-accent/15 text-foreground/95"
              }`}
            >
              {m.content}
            </div>
            {m.whatsappUrl && (
              <a
                href={m.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-medium px-3.5 py-2 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Hablar con Ivette por WhatsApp · +52 55 2257 0160 →
              </a>
            )}
            {isMentor && m.cited && m.cited.length > 0 && (
              <div className="mt-1 flex flex-wrap gap-1">
                {m.cited.map((id) => (
                  <span
                    key={id}
                    className="font-mono text-[9px] px-1.5 py-0.5 rounded border border-accent/20 text-muted"
                  >
                    {id}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
        {busy && <p className="text-[11px] text-muted">Alex está consultando tu ontología…</p>}
      </div>

      <div className="border-t border-accent/15 px-3 py-2 flex flex-wrap gap-1.5 bg-background/50">
        {(isMentor ? MENTOR_CHIPS : PUBLIC_CHIPS).map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => send(chip)}
            className="text-[10px] px-2 py-1 rounded border border-accent/25 text-muted hover:text-accent hover:border-accent/60 transition-colors"
          >
            {chip}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex items-center gap-2 border-t border-accent/20 p-2.5 bg-background/90"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={isMentor ? "Pregunta a Alex como tu cofundador…" : "Escribe tu pregunta…"}
          className="flex-1 bg-background/40 border border-accent/25 rounded px-3 py-2 text-xs text-foreground placeholder-muted focus:outline-none focus:border-accent/70"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          aria-label="Enviar mensaje"
          className="p-2 rounded border border-accent/40 text-accent hover:bg-accent hover:text-background disabled:opacity-40 transition-colors"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );

  if (isMentor) return panel;

  return open ? (
    panel
  ) : (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full border border-accent/50 bg-background/90 px-4 py-2.5 text-xs font-medium text-accent shadow-lg backdrop-blur-md hover:bg-accent hover:text-background transition-all"
    >
      <Sparkles className="w-4 h-4" />
      Hablar con Alex · IA de Ivette
    </button>
  );
}
