import { motion } from "framer-motion";
import { Reviews } from "./Reviews";
import jicalesLogo from "@/assets/jicales-restaurante.png.asset.json";
import dehesaLogo from "@/assets/dehesa-burgers.png.asset.json";
import tecnocasaLogo from "@/assets/tecnocasa-osuna.jpg.asset.json";

const cases = [
  {
    name: "Jicales Restaurante",
    logo: jicalesLogo.url,
    logoClass: "object-cover bg-foreground",
    place: "Osuna",
    result: "Vende 3 veces más",
    before: "No tenía presencia en redes sociales.",
    work: "Renovamos su imagen y pusimos el foco en su equipo, no solo en los platos.",
    after: "Triplicó sus ventas, se percibe como un restaurante de más valor y hoy es un referente en Osuna.",
  },
  {
    name: "Dehesa Burger's",
    logo: dehesaLogo.url,
    logoClass: "object-contain bg-secondary",
    place: "Fuentes de León",
    result: "De cero a referente",
    before: "Era un negocio nuevo, sin un rumbo claro.",
    work: "Creamos su marca desde cero: una identidad propia y un contenido cercano.",
    after: "Es la hamburguesería de referencia en su pueblo y alrededores, con público joven y de mediana edad.",
  },
  {
    name: "Tecnocasa Osuna",
    logo: tecnocasaLogo.url,
    logoClass: "object-contain bg-secondary",
    place: "Osuna",
    result: "De vendedores a personas que ayudan",
    before: "Solo publicaba anuncios de venta y alquiler.",
    work: "Mantuvimos su identidad y mostramos al equipo que hay detrás de cada operación.",
    after: "La gente ya no ve vendedores: ve personas que le ayudan a encontrar su casa. Más interacción, más interés y más ventas.",
  },
];

export function Cases() {
  return (
    <section id="casos" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Casos</span>
          <h2 className="mt-6 font-display text-5xl leading-[1.05] text-foreground md:text-7xl text-balance">
            Negocios como el tuyo, <span className="italic text-muted-foreground">antes y después</span>.
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {cases.map((c, i) => (
            <motion.article
              key={c.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="flex flex-col overflow-hidden rounded-[2rem] border border-border bg-background"
            >
              <div className="aspect-[4/3] overflow-hidden border-b border-border">
                <img
                  src={c.logo}
                  alt={`Logo de ${c.name}`}
                  loading="lazy"
                  width={480}
                  height={360}
                  className={`h-full w-full ${c.logoClass}`}
                />
              </div>
              <div className="flex flex-1 flex-col p-8">
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{c.place}</span>
                <h3 className="mt-2 font-display text-3xl text-foreground">{c.name}</h3>
                <p className="mt-4 w-fit rounded-full bg-foreground px-4 py-1.5 text-xs font-medium text-background">
                  {c.result}
                </p>
                <dl className="mt-7 space-y-5">
                  <div>
                    <dt className="text-xs uppercase tracking-[0.2em] text-sand-deep">Cómo estaba</dt>
                    <dd className="mt-2 text-sm text-muted-foreground">{c.before}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.2em] text-sand-deep">Qué hicimos</dt>
                    <dd className="mt-2 text-sm text-muted-foreground">{c.work}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.2em] text-sand-deep">Qué cambió</dt>
                    <dd className="mt-2 text-sm text-foreground">{c.after}</dd>
                  </div>
                </dl>
              </div>
            </motion.article>
          ))}
        </div>

        <Reviews />
      </div>
    </section>
  );
}
