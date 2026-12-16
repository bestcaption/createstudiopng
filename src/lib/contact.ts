import { z } from "zod";

// Shared by the contact form (browser) and its server function.
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Escribe tu nombre").max(100, "El nombre es demasiado largo"),
  business: z
    .string()
    .trim()
    .min(2, "Escribe el nombre de tu negocio")
    .max(120, "El nombre del negocio es demasiado largo"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s().-]+$/, "Escribe un teléfono válido")
    .refine((v) => {
      const digits = v.replace(/\D/g, "").length;
      return digits >= 9 && digits <= 15;
    }, "Escribe un teléfono válido"),
  privacy: z.literal(true, {
    errorMap: () => ({ message: "Debes aceptar la política de privacidad" }),
  }),
  // Hidden field a person leaves empty; bots tend to fill it.
  trap: z.string().max(200).default(""),
});

export type ContactInput = z.input<typeof contactSchema>;
