import { Nav } from "./Nav";
import { Footer } from "./Footer";

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="bg-background text-foreground">
      <Nav />
      <article className="mx-auto max-w-3xl px-6 pb-28 pt-40 md:pt-48">
        <h1 className="font-display text-5xl leading-[1.05] text-foreground md:text-7xl">{title}</h1>
        <div className="mt-12 space-y-10">{children}</div>
      </article>
      <Footer />
    </main>
  );
}

export function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-3xl text-foreground">{title}</h2>
      <div className="mt-4 space-y-3 text-muted-foreground">{children}</div>
    </section>
  );
}
