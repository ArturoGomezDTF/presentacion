// Contenido de la presentación. Cada tema es una tarjeta del carrusel; cada vista, una "pantalla" dentro del tema.
// Las vistas de tipo "quote" marcadas con `draft: true` son pensamientos en borrador: Arturo los ajusta con sus palabras.
// Cifras: Reporte final y recopilaciones semanales (/mnt/project-files).

export type Tone = "evergreen" | "offwhite" | "grass" | "aqua";

export type View =
  | { k: "statement"; lines: string[]; accent?: number[]; serif?: boolean; eyebrow?: string; ctx?: string }
  | { k: "type"; code: string; caption: string; ctx?: string }
  | { k: "stream"; lines: string[]; accent?: number[]; ctx?: string }
  | { k: "number"; value: number; prefix?: string; suffix?: string; label: string; sub?: string; ctx?: string }
  | { k: "stats"; eyebrow?: string; items: { value: number; prefix?: string; suffix?: string; label: string }[]; ctx?: string }
  | { k: "compare"; eyebrow?: string; rows: { label: string; before: string; after: string }[]; ctx?: string }
  | { k: "chart"; eyebrow: string; points: { w: number; v: number }[]; ctx?: string }
  | { k: "merge"; apps: string[]; into: string; caption: string; ctx?: string }
  | { k: "chips"; eyebrow?: string; title: string; items: string[]; foot?: string; ctx?: string }
  | { k: "steps"; eyebrow?: string; title: string; steps: { t: string; d: string }[]; ctx?: string }
  | { k: "quote"; text: string; draft?: boolean; ctx?: string }
  | { k: "phones"; title: string; apps: string[]; ctx?: string }
  | { k: "versus"; eyebrow?: string; title: string; note: string; before: { src: string; poster: string; label: string }; after: { src: string; poster: string; label: string }; ctx?: string }
  | { k: "fin"; ctx?: string };

export type Topic = {
  id: string;
  title: string;
  tag: string;
  tone: Tone;
  views: View[];
};

export const TOPICS: Topic[] = [
  {
    id: "cambiante",
    title: "Cambiante",
    tag: "la pregunta",
    tone: "evergreen",
    views: [
      {
        k: "type",
        code: "function cobrar(cuenta) {\n  const total = cuenta.subtotal + cuenta.propina;\n  return pasarela.cobrar(total);\n}",
        caption: "Antes, el código se escribía tecla por tecla.",
        ctx: "Arturo abre con una reflexión sobre cómo cambió la forma de producir software.",
      },
      {
        k: "stream",
        lines: ["Hoy lo producimos", "a escala industrial."],
        accent: [1],
        ctx: "Con asistentes de IA, un desarrollador genera en horas lo que antes tomaba semanas.",
      },
      {
        k: "statement",
        lines: ["¿El desarrollo de software", "va a morir?"],
        serif: true,
        ctx: "La pregunta que mucha gente se hace hoy.",
      },
      {
        k: "statement",
        lines: ["No muere.", "Cambia."],
        accent: [1],
        serif: true,
        ctx: "Tesis de la presentación: producir código ya es fácil; lo difícil, y lo valioso, es la calidad. El semestre en Even es la evidencia.",
      },
    ],
  },
  {
    id: "encontre",
    title: "Lo que encontré",
    tag: "agosto 2026",
    tone: "offwhite",
    views: [
      {
        k: "number",
        value: 0,
        label: "pruebas automatizadas",
        sub: "en ~65,000 líneas de backend que mueven dinero real",
        ctx: "Al llegar en agosto, el backend de Even no tenía pruebas y el CI no ejecutaba código.",
      },
      {
        k: "stats",
        eyebrow: "el diagnóstico",
        items: [
          { value: 71, label: "errores ignorados en silencio" },
          { value: 1860, label: "console.log sin estructura" },
          { value: 1086, label: "respuestas de error distintas" },
          { value: 178, label: "de 460 rutas sin autenticación" },
        ],
        ctx: "Diagnóstico DevOps con 13 hallazgos priorizados, aprobados por el equipo.",
      },
      {
        k: "merge",
        apps: ["Flex Bill", "Tap Order & Pay", "Pick & Go", "Room Service", "Tap & Pay"],
        into: "",
        caption: "5 apps. 5 repos casi idénticos. Cada corrección, cinco veces.",
        ctx: "El cálculo de comisiones estaba copiado 7 veces entre backend y frontends. Ninguna app de comensal tenía pruebas.",
      },
      {
        k: "quote",
        text: "No era un problema de bugs. Era un problema de fondo.",
        draft: true,
        ctx: "En una startup las decisiones se toman rápido. El aporte del semestre fue revisar esas decisiones desde la base: pruebas y arquitectura.",
      },
    ],
  },
  {
    id: "silencio",
    title: "Fallo en silencio",
    tag: "devops y calidad",
    tone: "evergreen",
    views: [
      {
        k: "statement",
        eyebrow: "✓ passed",
        lines: ["El CI estaba en verde.", "Pero no ejecutaba nada."],
        accent: [1],
        ctx: "El análisis de seguridad (Semgrep) llevaba desde junio en verde sin escanear. Se corrigió y se agregó un guardián que falla si el escaneo no corre.",
      },
      {
        k: "chart",
        eyebrow: "pruebas automatizadas del backend",
        points: [
          { w: 2, v: 0 },
          { w: 3, v: 275 },
          { w: 4, v: 509 },
          { w: 5, v: 1084 },
          { w: 7, v: 1416 },
          { w: 8, v: 5126 },
          { w: 9, v: 5378 },
          { w: 11, v: 5795 },
        ],
        ctx: "De 0 a más de 5,700 pruebas que el CI ejecuta en cada pull request. Cifras de las ejecuciones del CI por semana.",
      },
      {
        k: "compare",
        eyebrow: "que los errores se vean",
        rows: [
          { label: "errores de base de datos", before: "71 ignorados", after: "0" },
          { label: "registros", before: "1,860 console", after: "1 logger" },
          { label: "health check", before: "siempre 200", after: "real" },
        ],
        ctx: "Logger estructurado con identificador de petición y redacción de datos de tarjeta; manejador central de errores; reglas de Semgrep que impiden reintroducir cada patrón.",
      },
      {
        k: "number",
        value: 10.23,
        prefix: "$",
        label: "cobrados por una cuenta de $300",
        sub: "con una propina negativa. Hoy el monto lo calcula el servidor, no el teléfono.",
        ctx: "Integridad del cobro: el backend recalcula precio y monto en Flex Bill, Pick & Go, Room Service, carrito y Tap & Pay.",
      },
    ],
  },
  {
    id: "api",
    title: "API con contrato",
    tag: "zod y openapi",
    tone: "aqua",
    views: [
      {
        k: "stats",
        eyebrow: "una sola fuente de verdad",
        items: [
          { value: 356, label: "rutas documentadas en OpenAPI" },
          { value: 370, label: "rutas validadas con zod" },
        ],
        ctx: "La documentación se genera desde los mismos esquemas que validan las peticiones, así no se desfasa del código.",
      },
      {
        k: "steps",
        eyebrow: "aprendido a la mala",
        title: "Un esquema es una hipótesis.",
        steps: [
          { t: "PR #377", d: "revertido en producción a la hora" },
          { t: "Observar", d: "validar sin rechazar" },
          { t: "Medir", d: "284 peticiones reales" },
          { t: "Exigir", d: "ruta por ruta" },
        ],
        ctx: "El primer esquema se escribió leyendo el código y causó un error 500. De ahí salió el modo observación: medir contra tráfico real antes de rechazar.",
      },
      {
        k: "compare",
        eyebrow: "seguridad",
        rows: [
          { label: "rutas sin autenticación", before: "178", after: "protegidas" },
          { label: "llave de facturación", before: "expuesta", after: "cerrada" },
          { label: "issues de seguridad", before: "6", after: "5 corregidos" },
        ],
        ctx: "Auditoría de rutas con base en OWASP API Top 10. La fuga P0 devolvía en claro la llave de facturación de cada restaurante.",
      },
    ],
  },
  {
    id: "polotab",
    title: "PoloTab",
    tag: "integración pos",
    tone: "offwhite",
    views: [
      {
        k: "number",
        value: 6,
        label: "pagos de $300",
        sub: "llegaron al POS por una cuenta de $50.",
        ctx: "Antes de la corrección, una orden llegó a acumular pagos duplicados en el punto de venta.",
      },
      {
        k: "steps",
        eyebrow: "reintentos con espera creciente",
        title: "Cada pago llega una sola vez.",
        steps: [
          { t: "0", d: "min" },
          { t: "5", d: "min" },
          { t: "15", d: "min" },
          { t: "60", d: "min" },
          { t: "180", d: "min" },
        ],
        ctx: "Sincronización de menú sin duplicar ni borrar de más, pagos parciales y cierre de cuenta idempotentes, validado contra un plan de casos E2E.",
      },
      {
        k: "number",
        value: 40,
        suffix: "+",
        label: "PRs en equipo",
        sub: "en producción desde el 26 de octubre.",
        ctx: "Trabajo con el equipo de Even: correcciones, pruebas y validación en vivo.",
      },
    ],
  },
  {
    id: "monorepo",
    title: "5 → 1",
    tag: "even-core-services",
    tone: "grass",
    views: [
      {
        k: "merge",
        apps: ["Flex Bill", "Tap Order & Pay", "Pick & Go", "Room Service", "Tap & Pay"],
        into: "even-core-services",
        caption: "Un monorepo. Una corrección, cinco apps.",
        ctx: "Monorepo con npm workspaces y Turborepo: las cinco apps de comensal sobre paquetes compartidos.",
      },
      {
        k: "chips",
        eyebrow: "paquetes compartidos",
        title: "Se escribe una vez.",
        items: ["@even/ui", "@even/payments", "@even/api-client", "@even/cart", "@even/auth", "@even/i18n", "@even/realtime", "@even/security", "@even/e2e"],
        foot: "5 commissionCalculator → 1 createServicePayments",
        ctx: "Pruebas en el frontend parecían inviables con cinco repos y código repetido. Con paquetes compartidos se prueban una sola vez.",
      },
      {
        k: "stats",
        eyebrow: "cobros reales en desarrollo",
        items: [
          { value: 13, label: "cobros" },
          { value: 13, label: "transacciones distintas" },
          { value: 0, label: "duplicados" },
        ],
        ctx: "Prueba de punta a punta en las cinco apps, con Playwright en CI.",
      },
      {
        k: "statement",
        eyebrow: "salida a producción",
        lines: ["Un restaurante a la vez.", "Rollback en menos de 2 minutos."],
        accent: [1],
        ctx: "Rewrites de Vercel por restaurante: se conserva el dominio (Apple Pay, CORS, sesiones). El primer restaurante real (canary) ya opera sobre el monorepo.",
      },
    ],
  },
  {
    id: "rediseno",
    title: "El rediseño",
    tag: "un diseño, cinco apps",
    tone: "evergreen",
    views: [
      {
        k: "phones",
        title: "Un diseño. Cinco apps.",
        apps: ["Flex Bill", "Tap Order & Pay", "Pick & Go", "Room Service", "Tap & Pay"],
        ctx: "El diseño de Pick & Go se llevó a Room Service, Tap Order & Pay, Flex Bill y Tap & Pay sobre @even/ui.",
      },
      {
        k: "versus",
        eyebrow: "pick & go",
        title: "Antes y después.",
        note: "El mismo pedido, con los mismos datos, en las dos versiones.",
        before: { src: "/video/pickandgo-old.mp4", poster: "/video/pickandgo-old.jpg", label: "Antes · producción" },
        after: { src: "/video/pickandgo-red.mp4", poster: "/video/pickandgo-red.jpg", label: "Después · rediseño" },
        ctx: "Grabación automática del mismo flujo en ambas apps con una API simulada (sin cobros reales): menú, platillo, carrito, propina, pago y confirmación.",
      },
      {
        k: "steps",
        eyebrow: "unificación por fases",
        title: "Sin cambiar montos ni diseño.",
        steps: [
          { t: "0–1", d: "piezas y estilos" },
          { t: "2–3", d: "auth, navegación, sockets" },
          { t: "4", d: "pagos y comisiones" },
          { t: "5", d: "seguridad y config" },
        ],
        ctx: "Un PR por fase hacia una rama de integración: revisable y revertible por piezas.",
      },
    ],
  },
  {
    id: "aprendi",
    title: "Lo que aprendí",
    tag: "tres ideas",
    tone: "offwhite",
    views: [
      {
        k: "statement",
        eyebrow: "01",
        lines: ["Un esquema", "es una hipótesis."],
        accent: [1],
        ctx: "Validar contra tráfico real antes de exigir.",
      },
      {
        k: "statement",
        eyebrow: "02",
        lines: ["Verde", "no es ejecutado."],
        accent: [1],
        ctx: "Un check en verde solo vale si de verdad corrió algo.",
      },
      {
        k: "statement",
        eyebrow: "03",
        lines: ["La arquitectura correcta", "ahorra trabajo cada día."],
        accent: [1],
        ctx: "El monorepo convirtió cinco correcciones en una.",
      },
    ],
  },
  {
    id: "futuro",
    title: "Hacia dónde va",
    tag: "mi postura",
    tone: "evergreen",
    views: [
      {
        k: "statement",
        lines: ["Generar código", "ya es fácil."],
        serif: true,
        ctx: "Cierre: la reflexión vuelve.",
      },
      {
        k: "statement",
        lines: ["Lo difícil es saber", "si está bien."],
        accent: [1],
        serif: true,
        ctx: "El código generado no siempre es de calidad y puede ser vulnerable.",
      },
      {
        k: "number",
        value: 120,
        suffix: "+",
        label: "PRs en 16 semanas",
        sub: "con IA como herramienta y mi criterio como filtro.",
        ctx: "El desarrollo se apoyó en asistentes de IA (Claude Code) bajo la dirección y revisión de Arturo, que definió el alcance y validó cada cambio.",
      },
      {
        k: "quote",
        text: "El desarrollador no desaparece: pasa de escribir código a decidir, probar y diseñar.",
        draft: true,
        ctx: "Postura personal sobre hacia dónde va el oficio.",
      },
      {
        k: "quote",
        text: "No sé si volveremos a escribir código a mano. Creo que no. Pero nunca imaginé cómo lo producimos hoy.",
        draft: true,
      },
      { k: "fin" },
    ],
  },
];
