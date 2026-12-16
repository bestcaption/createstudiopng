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
            Entendemos tu negocio, le damos una identidad, mostramos a las personas que hay
            detrás y medimos qué funciona.
          </span>
        </motion.p>
      </div>
    </section>
  );
}
