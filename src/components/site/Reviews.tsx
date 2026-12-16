import { motion } from "framer-motion";
import { Star } from "lucide-react";

const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/1738sYnG4ysmE8gC6";

// Only real Google reviews go here. Until they can be loaded from Google, link to the listing.
export function Reviews() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8 }}
      className="mt-24 flex flex-col items-start justify-between gap-8 rounded-[2rem] border border-border bg-secondary p-8 md:flex-row md:items-center md:p-12"
    >
      <div>
        <div className="flex gap-1 text-sand-deep" aria-hidden>
          {[0, 1, 2, 3, 4].map((n) => (
            <Star key={n} size={20} fill="currentColor" strokeWidth={0} />
          ))}
        </div>
        <h3 className="mt-5 font-display text-4xl text-foreground md:text-5xl">
          Lo que dicen <span className="italic text-muted-foreground">nuestros clientes</span>.
        </h3>
        <p className="mt-4 max-w-md text-muted-foreground">
          Opiniones reales de negocios que trabajan con nosotros, publicadas en Google.
        </p>
      </div>
      <a
        href={GOOGLE_REVIEWS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-all hover:scale-[1.02]"
      >
        Ver reseñas en Google
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </a>
    </motion.div>
  );
}
