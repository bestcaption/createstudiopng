import { motion } from "framer-motion";
import { Clapperboard, Compass, Fingerprint, TrendingUp } from "lucide-react";

const services = [
  {
    icon: Compass,
    t: "Estrategia",
    d: "Estudiamos tu negocio y a tu público. Decidimos qué contar, a quién y para qué.",
    tags: ["Tu negocio", "Tu público", "Tus objetivos"],
  },
  {
    icon: Fingerprint,
    t: "Identidad",
    d: "Damos a tu marca una imagen y una voz propias, y mostramos a las personas que hay detrás.",
    tags: ["Imagen de marca", "Tono", "Tu equipo"],
  },
  {
    icon: Clapperboard,
    t: "Contenido",
    d: "Fotografía, video y diseño que genera negocio real, sin relleno y sin saber para qué se sube.",
    tags: ["Fotografía", "Vídeo", "Diseño"],
  },
  {
    icon: TrendingUp,
    t: "Gestión y resultados",
    d: "Estadística de tu negocio, pulso constante: pisa sobre seguro. Si el dato cambia, tú ya lo sabes: cero pasos en falso.",
    tags: ["Publicación", "Comunidad", "Informe mensual"],
  },
];

export function Services() {
  return (
    <section id="servicios" className="relative bg-secondary py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Servicios</span>
            <h2 className="mt-6 font-display text-5xl leading-[1.05] text-foreground md:text-7xl text-balance">
              No es solo foto y vídeo. <span className="italic text-muted-foreground">Es una estrategia completa</span>.
            </h2>
          </div>
          <p className="max-w-sm text-muted-foreground">
            Un solo equipo se encarga de todo, de la primera idea a los resultados.
          </p>
        </motion.div>

        <ol className="mt-16 grid gap-6 md:grid-cols-2">
          {services.map((s, i) => {
            const dark = i === 0;
            return (
              <motion.li
                key={s.t}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className={`group relative overflow-hidden rounded-[2rem] border p-8 transition-all duration-500 hover:-translate-y-1 md:p-10 ${
                  dark
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background text-foreground hover:border-foreground/40"
                }`}
              >
                <span
                  aria-hidden
                  className={`pointer-events-none absolute -right-2 -top-6 font-display text-[9rem] leading-none transition-transform duration-500 group-hover:-translate-y-1 ${
                    dark ? "text-background/10" : "text-secondary"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`relative flex h-14 w-14 items-center justify-center rounded-full ${
                    dark ? "bg-sand text-ink" : "bg-secondary text-foreground"
                  }`}
                >
                  <s.icon size={24} strokeWidth={1.5} />
                </span>
                <h3 className="relative mt-8 font-display text-4xl md:text-5xl">{s.t}</h3>
                <p className={`relative mt-4 max-w-md ${dark ? "text-background/75" : "text-muted-foreground"}`}>
                  {s.d}
                </p>
                <ul className="relative mt-8 flex flex-wrap gap-2">
                  {s.tags.map((tag) => (
                    <li
                      key={tag}
                      className={`rounded-full border px-3.5 py-1.5 text-xs ${
                        dark ? "border-background/25 text-background/80" : "border-border text-muted-foreground"
                      }`}
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
