import { motion } from "framer-motion";
import { Pending } from "./Pending";

const people = ["Manuel", "Jaime"];

const messages = [
  { t: "Trato directo", d: "Hablas siempre con nosotros. Sin intermediarios." },
  { t: "Participas en el proceso", d: "Ves cada paso y decides con nosotros." },
];

export function About() {
  return (
    <section id="quienes-somos" className="relative overflow-hidden bg-secondary py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Quiénes somos</span>
          <h2 className="mt-6 font-display text-5xl leading-[1.05] text-foreground md:text-7xl text-balance">
            Somos Manuel y Jaime. <span className="italic text-muted-foreground">Trabajas con nosotros.</span>
          </h2>
        </motion.div>

        <div className="mx-auto mt-16 grid max-w-4xl gap-6 sm:grid-cols-2">
          {people.map((name, i) => (
            <motion.article
              key={name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="overflow-hidden rounded-[2rem] border border-border bg-background"
            >
              <div className="flex aspect-[4/5] items-center justify-center border-b border-dashed border-border bg-secondary/60 p-6 text-center">
                <Pending>foto de {name}</Pending>
              </div>
              <div className="p-8">
                <h3 className="font-display text-4xl text-foreground">{name}</h3>
                <p className="mt-4 font-display text-xl italic leading-snug text-muted-foreground">
                  “<Pending>frase de {name}</Pending>”
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2">
          {messages.map((m) => (
            <div key={m.t} className="bg-background p-8 text-center md:p-10">
              <h3 className="font-display text-2xl text-foreground">{m.t}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{m.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
