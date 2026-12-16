import { motion } from "framer-motion";

const services = [
  { t: "Contenido", d: "Fotografía, vídeo y diseño gráfico." },
  { t: "Gestión de redes", d: "Estrategia, calendario, publicación, comunidad e informes." },
  { t: "Captación", d: "Embudos de venta, automatización y seguimiento de clientes." },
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
              Todo lo que hacemos <span className="italic text-muted-foreground">por ti</span>.
            </h2>
          </div>
          <p className="max-w-sm text-muted-foreground">
            Olvídate de contratar a varios proveedores. Un solo equipo se encarga de todo.
          </p>
        </motion.div>

        <ul className="mt-16 divide-y divide-border border-y border-border">
          {services.map((s, i) => (
            <motion.li
              key={s.t}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group grid cursor-default grid-cols-12 items-center gap-x-6 gap-y-3 px-2 py-9 transition-colors hover:bg-background/60 md:px-6"
            >
              <span className="col-span-2 font-display text-sm text-sand-deep md:col-span-1 md:text-base">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="col-span-10 font-display text-4xl text-foreground transition-transform group-hover:translate-x-2 md:col-span-5 md:text-5xl">
                {s.t}
              </span>
              <span className="col-span-12 text-muted-foreground md:col-span-6">{s.d}</span>
            </motion.li>
          ))}
        </ul>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 rounded-3xl border border-border bg-background p-8 md:flex md:items-center md:justify-between md:gap-10 md:p-10"
        >
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-sand-deep">Servicio complementario</span>
            <h3 className="mt-3 font-display text-3xl text-foreground md:text-4xl">Branding</h3>
          </div>
          <p className="mt-4 max-w-md text-muted-foreground md:mt-0">
            Creamos o renovamos la imagen de tu marca: logo, colores y estilo.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
