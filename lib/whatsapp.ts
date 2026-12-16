import "server-only";

// WhatsApp Cloud API (Meta Graph API) — used by the admin WhatsApp console.
// Token = system user access token of the "Fahd AI Services" portfolio (server-only, never sent to the browser).
export function waConfig() {
  return {
    token: process.env.WHATSAPP_TOKEN || "",
    wabaId: process.env.WHATSAPP_WABA_ID || "",
    phoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID || "",
    version: process.env.WHATSAPP_GRAPH_VERSION || "v23.0",
  };
}

export const isWhatsAppConfigured = () => {
  const c = waConfig();
  return Boolean(c.token && c.wabaId && c.phoneNumberId);
};

type GraphResult<T> = { ok: true; data: T } | { ok: false; error: string };

export async function graph<T = unknown>(path: string, init: { method?: "GET" | "POST"; body?: unknown } = {}): Promise<GraphResult<T>> {
  const c = waConfig();
  if (!c.token) return { ok: false, error: "WhatsApp is not configured (WHATSAPP_TOKEN missing)." };
  try {
    const res = await fetch(`https://graph.facebook.com/${c.version}/${path}`, {
      method: init.method ?? "GET",
      headers: { Authorization: `Bearer ${c.token}`, "Content-Type": "application/json" },
      body: init.body ? JSON.stringify(init.body) : undefined,
      cache: "no-store",
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      const e = (json as { error?: { message?: string; code?: number; error_user_msg?: string } }).error;
      return { ok: false, error: e ? `${e.error_user_msg || e.message} (code ${e.code})` : `HTTP ${res.status}` };
    }
    return { ok: true, data: json as T };
  } catch {
    return { ok: false, error: "Could not reach the WhatsApp API. Please try again." };
  }
}

export type WaTemplate = { id: string; name: string; status: string; category: string; language: string; components?: { type: string; text?: string }[] };
export type WaPhone = { id: string; display_phone_number: string; verified_name: string; quality_rating?: string; status?: string };

export async function getPhone() {
  const c = waConfig();
  return graph<WaPhone>(`${c.phoneNumberId}?fields=display_phone_number,verified_name,quality_rating,status`);
}

export async function listTemplates() {
  const c = waConfig();
  return graph<{ data: WaTemplate[] }>(`${c.wabaId}/message_templates?fields=id,name,status,category,language,components&limit=50`);
}
