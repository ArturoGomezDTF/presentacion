// Sincronía orador → invitados con Supabase Realtime (solo broadcast + presence; no hay tablas ni datos guardados).
// Cualquier cliente con la llave publicable puede emitir en el canal: el modo orador es una comodidad, no un control de acceso.
import { createClient, type RealtimeChannel } from "@supabase/supabase-js";

export type NavState = { topic: number | null; view: number; hub: number };
export type Cursor = { x: number; y: number; t: number };

const URL = import.meta.env.VITE_SUPABASE_URL;
const KEY = import.meta.env.VITE_SUPABASE_KEY;
const HOST_KEY = import.meta.env.VITE_HOST_KEY as string | undefined;

export function detectHost(): boolean {
  try {
    const q = new URLSearchParams(location.search).get("orador");
    if (q && HOST_KEY && q === HOST_KEY) {
      sessionStorage.setItem("orador", "1");
      history.replaceState(null, "", location.pathname);
      return true;
    }
    return sessionStorage.getItem("orador") === "1";
  } catch {
    return false;
  }
}

type Handlers = {
  onState: (s: NavState) => void;
  onCursor: (c: Cursor) => void;
  onPeers: (p: { viewers: number; hostOnline: boolean }) => void;
  getState: () => NavState;
};

export function connect(isHost: boolean, h: Handlers) {
  const id = Math.random().toString(36).slice(2);
  let ch: RealtimeChannel | null = null;
  let ready = false;
  let beat: number | undefined;

  try {
    if (!URL || !KEY) throw new Error("Sin configuración de Supabase");
    const sb = createClient(URL, KEY, { realtime: { params: { eventsPerSecond: 30 } } });
    ch = sb.channel("presentacion-estancia", { config: { broadcast: { self: false }, presence: { key: id } } });

    ch.on("broadcast", { event: "state" }, ({ payload }) => {
      if (!isHost) h.onState(payload as NavState);
    })
      .on("broadcast", { event: "cursor" }, ({ payload }) => {
        if (!isHost) h.onCursor(payload as Cursor);
      })
      .on("broadcast", { event: "hello" }, () => {
        if (isHost) sendState(h.getState());
      })
      .on("presence", { event: "sync" }, () => {
        const st = ch!.presenceState<{ role: string }>();
        const metas = Object.values(st).flat();
        h.onPeers({
          viewers: metas.filter((m) => m.role === "guest").length,
          hostOnline: metas.some((m) => m.role === "host"),
        });
      })
      .subscribe(async (status) => {
        if (status !== "SUBSCRIBED") return;
        ready = true;
        await ch!.track({ role: isHost ? "host" : "guest" });
        if (isHost) {
          sendState(h.getState());
          beat = window.setInterval(() => sendState(h.getState()), 3000);
        } else {
          ch!.send({ type: "broadcast", event: "hello", payload: {} });
        }
      });
  } catch {
    // Sin red o sin Supabase: la presentación funciona sola.
  }

  function sendState(s: NavState) {
    if (ready && ch) ch.send({ type: "broadcast", event: "state", payload: s });
  }
  let lastCursor = 0;
  function sendCursor(x: number, y: number) {
    const now = performance.now();
    if (!ready || !ch || now - lastCursor < 33) return;
    lastCursor = now;
    ch.send({ type: "broadcast", event: "cursor", payload: { x: Math.round(x), y: Math.round(y), t: Date.now() } });
  }

  return {
    sendState,
    sendCursor,
    close: () => {
      clearInterval(beat);
      ch?.unsubscribe();
    },
  };
}
