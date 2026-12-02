# No muere, cambia

Presentación interactiva de la estancia profesional de Arturo Gómez en Even (Dataframe AI), 2026.

- Carrusel vertical infinito de temas; cada tarjeta se expande en su vista.
- Modo orador: `?orador=<clave>` sincroniza a los invitados (Supabase Realtime, solo broadcast y presence).
- Teclado: ↑↓ explorar · Enter abrir · ←→ vistas · Esc volver · 1–9 saltar a un tema · C contexto.

```bash
npm install
npm run dev
```

Variables (ver `.env.example`), configuradas en Vercel: `VITE_SUPABASE_URL`, `VITE_SUPABASE_KEY`, `VITE_HOST_KEY`.
