import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "@/components/site/LegalPage";
import { Pending } from "@/components/site/Pending";

const title = "Aviso legal | Creatê";
const description = "Aviso legal de la web de Creatê: titular, condiciones de uso y propiedad intelectual.";

export const Route = createFileRoute("/aviso-legal")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://createstudiopng.es/aviso-legal" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://createstudiopng.es/aviso-legal" }],
  }),
  component: AvisoLegal,
});

function AvisoLegal() {
  return (
    <LegalPage title="Aviso legal">
      <LegalSection title="Titular de la web">
        <p>Nombre o razón social: <Pending /></p>
        <p>NIF/CIF: <Pending /></p>
        <p>Domicilio: <Pending /></p>
        <p>Email: createstudio.png@gmail.com</p>
        <p>Teléfono: <Pending /></p>
      </LegalSection>
      <LegalSection title="Condiciones de uso">
        <p><Pending>texto de condiciones de uso</Pending></p>
      </LegalSection>
      <LegalSection title="Propiedad intelectual">
        <p><Pending>texto de propiedad intelectual</Pending></p>
      </LegalSection>
      <LegalSection title="Responsabilidad">
        <p><Pending>texto de limitación de responsabilidad</Pending></p>
      </LegalSection>
      <LegalSection title="Legislación aplicable">
        <p><Pending>legislación y jurisdicción</Pending></p>
      </LegalSection>
    </LegalPage>
  );
}
