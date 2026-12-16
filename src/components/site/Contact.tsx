import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Mail, MessageCircle } from "lucide-react";
import { contactSchema } from "@/lib/contact";
import { submitContact } from "@/lib/contact.functions";
import { Pending } from "./Pending";

const CONTACT_EMAIL = "createstudio.png@gmail.com";
// [PENDIENTE] Número de WhatsApp con prefijo y sin espacios, por ejemplo "34600000000".
const WHATSAPP_NUMBER = "";

type Field = "name" | "business" | "phone" | "privacy";

const inputClass =
  "mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3.5 text-base text-foreground outline-hidden transition-colors placeholder:text-muted-foreground/60 focus:border-foreground";

export function Contact() {
  const send = useServerFn(submitContact);
  const [values, setValues] = useState({ name: "", business: "", phone: "", trap: "" });
  const [privacy, setPrivacy] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (res) => {
      if (res.ok) {
        setStatus("success");
        setValues({ name: "", business: "", phone: "", trap: "" });
        setPrivacy(false);
      } else {
        setStatus("error");
      }
    },
    onError: () => setStatus("error"),
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mutation.isPending) return;
    setStatus("idle");
    const parsed = contactSchema.safeParse({ ...values, privacy });
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as Field | undefined;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: { ...values, privacy: true } });
  };

  const set = (k: "name" | "business" | "phone" | "trap") => (e: React.ChangeEvent<HTMLInputElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  return (
    <section id="contacto" className="relative isolate overflow-hidden py-28 md:py-40 grain">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          aria-hidden
          className="absolute -top-32 left-1/2 h-[600px] w-[700px] -translate-x-1/2 rounded-full bg-sand blob"
          animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-2 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Contacto</span>
          <h2 className="mt-6 font-display text-5xl leading-[1.02] text-foreground md:text-7xl text-balance">
            Pide tu <span className="italic text-muted-foreground">revisión gratuita</span>.
          </h2>
          <p className="mt-8 max-w-md text-muted-foreground">
            Déjanos tus datos. Revisamos tu perfil y te llamamos para contarte qué mejoraríamos.
          </p>

          <div className="mt-10 flex flex-col items-start gap-4">
            {WHATSAPP_NUMBER ? (
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-all hover:scale-[1.02]"
              >
                <MessageCircle size={18} strokeWidth={1.5} />
                Escríbenos por WhatsApp
              </a>
            ) : (
              <span className="inline-flex flex-wrap items-center gap-3 rounded-full border border-dashed border-border bg-background/70 px-6 py-3.5 text-sm font-medium text-muted-foreground">
                <MessageCircle size={18} strokeWidth={1.5} />
                Escríbenos por WhatsApp
                <Pending>número</Pending>
              </span>
            )}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex max-w-full items-center gap-3 text-sm text-foreground hover:text-muted-foreground"
            >
              <Mail size={18} strokeWidth={1.5} className="shrink-0" />
              <span className="min-w-0 break-all">{CONTACT_EMAIL}</span>
            </a>
          </div>

          <div className="mt-12 grid gap-8 text-sm sm:grid-cols-2">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Respuesta</div>
              <p className="mt-2 text-foreground">Respuesta en menos de 24 horas laborables</p>
            </div>
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Instagram</div>
              <a
                href="https://www.instagram.com/createstudio.png/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-foreground hover:text-muted-foreground"
              >
                @createstudio.png
              </a>
            </div>
          </div>
        </motion.div>

        <motion.form
          noValidate
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="rounded-[2rem] border border-border bg-background/80 p-7 backdrop-blur-xl sm:p-10"
        >
          <div className="space-y-6">
            <div>
              <label htmlFor="contact-name" className="text-sm font-medium text-foreground">
                Nombre
              </label>
              <input
                id="contact-name"
                name="name"
                autoComplete="name"
                value={values.name}
                onChange={set("name")}
                aria-invalid={Boolean(errors.name)}
                className={inputClass}
              />
              {errors.name && <p className="mt-2 text-sm text-destructive">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="contact-business" className="text-sm font-medium text-foreground">
                Negocio
              </label>
              <input
                id="contact-business"
                name="business"
                autoComplete="organization"
                value={values.business}
                onChange={set("business")}
                aria-invalid={Boolean(errors.business)}
                className={inputClass}
              />
              {errors.business && <p className="mt-2 text-sm text-destructive">{errors.business}</p>}
            </div>
            <div>
              <label htmlFor="contact-phone" className="text-sm font-medium text-foreground">
                Teléfono
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={set("phone")}
                aria-invalid={Boolean(errors.phone)}
                className={inputClass}
              />
              {errors.phone && <p className="mt-2 text-sm text-destructive">{errors.phone}</p>}
            </div>

            {/* Hidden from people; bots fill it. */}
            <div className="hidden" aria-hidden>
              <label htmlFor="contact-web">Web</label>
              <input id="contact-web" name="web" tabIndex={-1} autoComplete="off" value={values.trap} onChange={set("trap")} />
            </div>

            <div>
              <div className="flex items-start gap-3">
                <input
                  id="contact-privacy"
                  type="checkbox"
                  checked={privacy}
                  onChange={(e) => setPrivacy(e.target.checked)}
                  aria-invalid={Boolean(errors.privacy)}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-foreground"
                />
                <label htmlFor="contact-privacy" className="text-sm text-muted-foreground">
                  He leído y acepto la{" "}
                  <Link to="/politica-de-privacidad" className="text-foreground underline underline-offset-4">
                    política de privacidad
                  </Link>
                  .
                </label>
              </div>
              {errors.privacy && <p className="mt-2 text-sm text-destructive">{errors.privacy}</p>}
            </div>
          </div>

          <button
            type="submit"
            disabled={mutation.isPending}
            className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-7 py-4 text-sm font-medium text-background transition-all hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
          >
            {mutation.isPending ? "Enviando…" : "Pedir revisión gratuita"}
            {!mutation.isPending && <span className="transition-transform group-hover:translate-x-1">→</span>}
          </button>

          {status === "success" && (
            <p role="status" className="mt-5 rounded-2xl bg-secondary px-4 py-3 text-sm text-foreground">
              Hemos recibido tus datos. Te llamamos en menos de 24 horas laborables.
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="mt-5 rounded-2xl border border-destructive/40 px-4 py-3 text-sm text-destructive">
              No hemos podido enviar tus datos. Inténtalo de nuevo o escríbenos a {CONTACT_EMAIL}.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
