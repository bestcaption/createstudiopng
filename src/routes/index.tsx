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
      { title: "Creatê | Fotografía, vídeo y redes sociales en Osuna y Sevilla" },
      {
        name: "description",
        content:
          "Creamos contenido y gestionamos las redes de negocios locales para atraer clientes.",
      },
      {
        property: "og:title",
        content: "Creatê | Fotografía, vídeo y redes sociales en Osuna y Sevilla",
      },
      {
        property: "og:description",
        content:
          "Creamos contenido y gestionamos las redes de negocios locales para atraer clientes.",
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
