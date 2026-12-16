import { motion } from "framer-motion";
import { Pending } from "./Pending";

const steps = ["Cómo estaba", "Qué hicimos", "Qué cambió"];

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
          {[1, 2, 3].map((n, i) => (
            <motion.article
              key={n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="flex flex-col overflow-hidden rounded-[2rem] border border-border bg-background"
            >
              <div className="flex aspect-[4/3] items-center justify-center border-b border-dashed border-border bg-secondary p-6 text-center">
                <Pending>foto o vídeo del caso {n}</Pending>
              </div>
              <div className="flex flex-1 flex-col p-8">
                <h3 className="font-display text-3xl text-foreground">
                  <Pending>nombre del negocio</Pending>
                </h3>
                <dl className="mt-6 space-y-5">
                  {steps.map((s) => (
                    <div key={s}>
                      <dt className="text-xs uppercase tracking-[0.2em] text-sand-deep">{s}</dt>
                      <dd className="mt-2 text-sm text-muted-foreground">
                        <Pending />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8 }}
          className="mt-24"
        >
          <h3 className="font-display text-4xl text-foreground md:text-5xl">
            Lo que dicen <span className="italic text-muted-foreground">nuestros clientes</span>.
          </h3>
          <div className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <figure key={n} className="flex flex-col bg-background p-8 md:p-10">
                <blockquote className="flex-1 font-display text-2xl leading-snug text-foreground">
                  “<Pending>testimonio {n}</Pending>”
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-dashed border-border bg-secondary text-[0.6rem] uppercase tracking-wider text-muted-foreground">
                    Foto
                  </span>
                  <span className="min-w-0 text-sm">
                    <span className="block text-foreground">
                      <Pending>nombre</Pending>
                    </span>
                    <span className="mt-1 block text-muted-foreground">
                      <Pending>negocio</Pending>
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
