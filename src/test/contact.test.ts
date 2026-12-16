import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact";

const valid = { name: "Ana López", business: "Bar La Plaza", phone: "+34 600 123 456", privacy: true };

describe("contact form rules", () => {
  it("accepts name, business and phone with the privacy policy accepted", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects a submission without accepting the privacy policy", () => {
    expect(contactSchema.safeParse({ ...valid, privacy: false }).success).toBe(false);
  });
  it("requires name, business and phone", () => {
    expect(contactSchema.safeParse({ ...valid, name: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, business: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, phone: "" }).success).toBe(false);
  });
  it("rejects a phone that is not a phone number", () => {
    expect(contactSchema.safeParse({ ...valid, phone: "12345" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, phone: "llámame" }).success).toBe(false);
  });
});
