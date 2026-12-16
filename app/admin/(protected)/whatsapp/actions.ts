"use server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin, logAdmin } from "@/lib/admin";
import { graph, waConfig } from "@/lib/whatsapp";
import { bodyVars, varsProblem } from "@/lib/whatsapp-vars";
import type { ActionState } from "../../actions";

const phone = z.string().transform((s) => s.replace(/[^\d]/g, "")).pipe(z.string().min(8, "Enter the number with country code, e.g. 923001234567").max(15));

// ---------- whatsapp_business_messaging: send a message ----------
const sendSchema = z.object({
  to: phone,
  kind: z.enum(["template", "text"]),
  template: z.string().max(512).optional(),
  language: z.string().max(15).optional(),
  text: z.string().max(4096).optional(),
});

export async function sendWhatsApp(_: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const p = sendSchema.safeParse(Object.fromEntries(form));
  if (!p.success) return { error: p.error.issues[0]?.message ?? "Invalid input." };
  const { to, kind, template, language, text } = p.data;
  if (kind === "text" && !text?.trim()) return { error: "Write a message." };
  if (kind === "template" && !template) return { error: "Choose a template." };

  // Values for {{1}}, {{2}} … arrive as p_1, p_2 … (one input per variable of the chosen template).
  const params = Array.from(form.keys()).filter((k) => /^p_\d+$/.test(k))
    .sort((a, b) => Number(a.slice(2)) - Number(b.slice(2)))
    .map((k) => String(form.get(k) ?? "").trim());
  if (kind === "template" && params.some((v) => !v)) return { error: "Fill in every variable of the template." };
  if (params.some((v) => v.length > 1024)) return { error: "A variable value is too long." };

  const body = kind === "text"
    ? { messaging_product: "whatsapp", to, type: "text", text: { body: text!.trim() } }
    : { messaging_product: "whatsapp", to, type: "template", template: {
        name: template, language: { code: language || "en_US" },
        ...(params.length ? { components: [{ type: "body", parameters: params.map((text) => ({ type: "text", text })) }] } : {}),
      } };

  const r = await graph<{ messages?: { id: string }[] }>(`${waConfig().phoneNumberId}/messages`, { method: "POST", body });
  if (!r.ok) return { error: r.error };
  const id = r.data.messages?.[0]?.id ?? "";
  await logAdmin("whatsapp.send", "whatsapp_message", id, { to: `***${to.slice(-4)}`, kind, template: template ?? null });
  return { ok: true, message: `Sent. Message ID: ${id}` };
}

// ---------- whatsapp_business_management: create a message template ----------
const templateSchema = z.object({
  name: z.string().regex(/^[a-z0-9_]{1,512}$/, "Name: lowercase letters, numbers and _ only"),
  category: z.enum(["UTILITY", "MARKETING"]),
  language: z.string().min(2).max(15),
  body: z.string().min(1).max(1024),
});

export async function createTemplate(_: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const p = templateSchema.safeParse(Object.fromEntries(form));
  if (!p.success) return { error: p.error.issues[0]?.message ?? "Invalid input." };
  const { name, category, language, body } = p.data;
  const problem = varsProblem(body);
  if (problem) return { error: problem };
  // Meta needs one example value per variable (ex_1, ex_2 …) to review the template.
  const examples = bodyVars(body).map((n) => String(form.get(`ex_${n}`) ?? "").trim());
  if (examples.some((v) => !v)) return { error: "Give an example value for every variable." };
  const component = examples.length
    ? { type: "BODY", text: body, example: { body_text: [examples] } }
    : { type: "BODY", text: body };
  const r = await graph<{ id: string; status: string }>(`${waConfig().wabaId}/message_templates`, {
    method: "POST",
    body: { name, category, language, components: [component] },
  });
  if (!r.ok) return { error: r.error };
  await logAdmin("whatsapp.template_create", "whatsapp_template", r.data.id, { name, category, language });
  revalidatePath("/admin/whatsapp");
  return { ok: true, message: `Template "${name}" submitted to Meta. Status: ${r.data.status}` };
}
