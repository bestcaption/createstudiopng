import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Intro } from "@/components/site/Intro";
import { Cases } from "@/components/site/Cases";
import { Metrics } from "@/components/site/Metrics";
import { Services } from "@/components/site/Services";
import { Packs } from "@/components/site/Packs";
import { Clients } from "@/components/site/Clients";
import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Creatê | Estrategia y redes sociales para negocios de Osuna y Sevilla" },
      {
        name: "description",
        content:
          "Damos identidad a tu negocio, mostramos a las personas que hay detrás y gestionamos tus redes para atraer clientes.",
      },
      {
        property: "og:title",
        content: "Creatê | Estrategia y redes sociales para negocios de Osuna y Sevilla",
      },
      {
        property: "og:description",
        content:
          "Damos identidad a tu negocio, mostramos a las personas que hay detrás y gestionamos tus redes para atraer clientes.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://createstudiopng.es/" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://createstudiopng.es/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-background text-foreground">
      <Nav />
      <Hero />
      <Marquee />
      <Intro />
      <Cases />
      <Metrics />
      <Clients />
      <Services />
      <Packs />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
