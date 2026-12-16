import { motion } from "framer-motion";

const packs = [
  {
    name: "Culture",
    tagline: "Para negocios que quieren una presencia constante y con estrategia.",
    price: "500 €",
    iva: "605 € con IVA",
    highlight: true,
    features: [
      "Estrategia y contenido por objetivos",
      "1 sesión mensual de fotografía y vídeo",
      "Diseño gráfico, edición de vídeo y textos",
      "Estrategia para TikTok",
      "Estadísticas avanzadas con Metricool",
      "Auditoría mensual: qué funciona y qué cambiamos",
      "Curso de creación de contenido y guías prácticas de regalo",
    ],
  },
  {
    name: "Legacy",
    tagline: "Para negocios que además quieren captar y atender clientes.",
    price: "700 €",
    iva: "847 € con IVA",
    highlight: false,
    features: [
      "Todo lo de Culture",
      "Contenido planificado para varias redes, con series y campañas",
      "Embudos de venta: convertimos seguidores en clientes",
      "Gestión del canal de WhatsApp",
      "Gestión de mensajes y atención al cliente",
    ],
  },
];

export function Packs() {
  return (
    <section id="packs" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Packs</span>
          <h2 className="mt-6 font-display text-5xl leading-[1.05] text-foreground md:text-7xl text-balance">
            Dos formas de <span className="italic text-muted-foreground">crecer con nosotros</span>.
          </h2>
          <p className="mt-6 text-muted-foreground">Precio fijo al mes. Sin sorpresas.</p>
        </motion.div>

        <div className="mx-auto mt-16 grid max-w-4xl gap-6 md:grid-cols-2">
          {packs.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className={`relative flex flex-col overflow-hidden rounded-[2rem] border p-8 transition-all sm:p-10 ${
                p.highlight
                  ? "border-foreground bg-foreground text-background shadow-[0_30px_80px_-30px_rgba(0,0,0,0.4)]"
                  : "border-border bg-background hover:border-foreground/40"
              }`}
            >
              {p.highlight && (
                <span className="mb-6 inline-flex w-fit items-center gap-1.5 rounded-full bg-sand-deep px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-ink">
                  Más solicitado
                </span>
              )}

              <div>
                <h3 className={`font-display text-4xl italic ${p.highlight ? "text-sand" : "text-sand-deep"}`}>
                  {p.name}
                </h3>
                <p className={`mt-3 text-sm ${p.highlight ? "text-background/70" : "text-muted-foreground"}`}>
                  {p.tagline}
                </p>
              </div>

              <div className="mt-8 flex items-baseline gap-2">
                <span className="font-display text-6xl tracking-tight">{p.price}</span>
                <span className={`text-sm ${p.highlight ? "text-background/60" : "text-muted-foreground"}`}>
                  /mes
                </span>
              </div>
              <div className={`mt-1 text-xs ${p.highlight ? "text-background/50" : "text-muted-foreground"}`}>
                {p.iva}
              </div>

              <ul
                className={`mt-8 flex-1 space-y-4 border-t pt-8 text-sm ${
                  p.highlight ? "border-background/20 text-background/85" : "border-border text-foreground/85"
                }`}
              >
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span
                      className={`mt-2 h-1 w-1 shrink-0 rounded-full ${
                        p.highlight ? "bg-sand-deep" : "bg-foreground"
                      }`}
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contacto"
                className={`group mt-10 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-all hover:scale-[1.02] ${
                  p.highlight ? "bg-background text-foreground" : "bg-foreground text-background"
                }`}
              >
                Quiero {p.name}
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </motion.article>
          ))}
        </div>

        <p className="mt-12 text-center text-muted-foreground">
          ¿Necesitas algo a medida?{" "}
          <a href="#contacto" className="text-foreground underline underline-offset-4 hover:text-muted-foreground">
            Cuéntanoslo.
          </a>
        </p>
      </div>
    </section>
  );
}
