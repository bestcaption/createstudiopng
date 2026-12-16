import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

const links = [
  { hash: "top", label: "Inicio" },
  { hash: "casos", label: "Casos" },
  { hash: "servicios", label: "Servicios" },
  { hash: "packs", label: "Packs" },
  { hash: "quienes-somos", label: "Quiénes somos" },
  { hash: "contacto", label: "Contacto" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <div
        className={`flex w-full max-w-6xl items-center justify-between rounded-full border px-4 py-2.5 transition-all sm:px-5 duration-500 ${
          scrolled
            ? "border-border/60 bg-background/70 backdrop-blur-xl shadow-[0_8px_40px_-12px_rgba(0,0,0,0.08)]"
            : "border-transparent bg-transparent"
        }`}
      >
        <Link to="/" hash="top" className="flex shrink-0 items-center gap-2">
          <Logo className="h-5 w-auto shrink-0 object-contain sm:h-6 md:h-7" />
        </Link>

        <nav className="hidden items-center gap-5 md:flex lg:gap-8">
          {links.map((l) => (
            <Link
              key={l.hash}
              to="/"
              hash={l.hash}
              className="whitespace-nowrap text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/"
          hash="contacto"
          className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-foreground px-3.5 py-2 text-[0.7rem] font-medium text-background transition-all hover:gap-3 hover:bg-foreground/90 sm:px-4 sm:text-sm"
        >
          Revisión gratuita
          <span className="transition-transform group-hover:translate-x-0.5">→</span>
        </Link>
      </div>
    </motion.header>
  );
}
