import { motion } from "framer-motion";

export function Intro() {
  return (
    <section className="relative bg-foreground py-28 text-background md:py-40">
      <div className="mx-auto max-w-5xl px-6">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="font-display text-4xl leading-[1.1] text-balance md:text-6xl"
        >
          Publicar por publicar no trae clientes.{" "}
          <span className="italic text-sand-deep">
            Planificamos cada contenido con un objetivo, medimos si lo cumple y, si no, cambiamos
            la estrategia.
          </span>
        </motion.p>
      </div>
    </section>
  );
}
