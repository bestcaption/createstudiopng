import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "@/components/site/LegalPage";
import { Pending } from "@/components/site/Pending";

const title = "Política de privacidad | Creatê";
const description = "Cómo trata Creatê los datos que nos dejas en el formulario de contacto.";

export const Route = createFileRoute("/politica-de-privacidad")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://createstudiopng.es/politica-de-privacidad" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://createstudiopng.es/politica-de-privacidad" }],
  }),
  component: PoliticaPrivacidad,
});

function PoliticaPrivacidad() {
  return (
    <LegalPage title="Política de privacidad">
      <LegalSection title="Responsable de los datos">
        <p>Nombre o razón social: <Pending /></p>
        <p>NIF/CIF: <Pending /></p>
        <p>Domicilio: <Pending /></p>
        <p>Email: createstudio.png@gmail.com</p>
      </LegalSection>
      <LegalSection title="Qué datos recogemos">
        <p>En el formulario de contacto te pedimos tu nombre, el nombre de tu negocio y tu teléfono.</p>
      </LegalSection>
      <LegalSection title="Para qué los usamos">
        <p><Pending>finalidad del tratamiento</Pending></p>
      </LegalSection>
      <LegalSection title="Base legal">
        <p><Pending>base legal del tratamiento</Pending></p>
      </LegalSection>
      <LegalSection title="Cuánto tiempo los guardamos">
        <p><Pending>plazo de conservación</Pending></p>
      </LegalSection>
      <LegalSection title="Con quién los compartimos">
        <p><Pending>destinatarios y proveedores</Pending></p>
      </LegalSection>
      <LegalSection title="Tus derechos">
        <p><Pending>cómo ejercer los derechos de acceso, rectificación, supresión y oposición</Pending></p>
      </LegalSection>
    </LegalPage>
  );
}
