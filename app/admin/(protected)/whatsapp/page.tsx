import { requireAdmin } from "@/lib/admin";
import { PageTitle, Badge } from "@/components/admin/ui";
import { SendMessageForm, CreateTemplateForm } from "@/components/admin/WhatsAppForms";
import { isWhatsAppConfigured, getPhone, listTemplates } from "@/lib/whatsapp";

export const metadata = { title: "WhatsApp" };

const tone = (s: string) => (s === "APPROVED" ? "good" : s === "REJECTED" ? "bad" : "warn") as "good" | "bad" | "warn";

export default async function WhatsAppPage() {
  await requireAdmin();
  if (!isWhatsAppConfigured()) {
    return (
      <>
        <PageTitle title="WhatsApp" sub="Send messages and manage message templates through the WhatsApp Business Platform." />
        <div className="card p-6 text-sm text-silver">WhatsApp is not connected yet. Add <code>WHATSAPP_TOKEN</code>, <code>WHATSAPP_WABA_ID</code> and <code>WHATSAPP_PHONE_NUMBER_ID</code> in Vercel, then redeploy.</div>
      </>
    );
  }
  const [phone, templates] = await Promise.all([getPhone(), listTemplates()]);
  const list = templates.ok ? templates.data.data : [];
  return (
    <>
      <PageTitle title="WhatsApp" sub="Send messages to customers and manage message templates through the WhatsApp Business Platform." />
      <div className="card mb-4 flex flex-wrap items-center justify-between gap-3 p-5 text-sm">
        {phone.ok ? (
          <div><p className="text-white">{phone.data.verified_name}</p><p className="font-mono text-xs text-silver-400">{phone.data.display_phone_number}</p></div>
        ) : <p className="text-rose-200">{phone.error}</p>}
        {phone.ok && <div className="flex gap-2">{phone.data.status && <Badge tone="info">{phone.data.status}</Badge>}{phone.data.quality_rating && <Badge>Quality: {phone.data.quality_rating}</Badge>}</div>}
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <section className="card p-5" aria-labelledby="send-h">
          <h2 id="send-h" className="mb-4 font-medium text-white">Send a message</h2>
          <SendMessageForm templates={list} />
        </section>
        <section className="card p-5" aria-labelledby="tpl-h">
          <h2 id="tpl-h" className="mb-4 font-medium text-white">Create a message template</h2>
          <CreateTemplateForm />
        </section>
      </div>
      <section className="card mt-4 p-5" aria-labelledby="list-h">
        <h2 id="list-h" className="mb-3 font-medium text-white">Message templates</h2>
        {!templates.ok && <p className="text-sm text-rose-200">{templates.error}</p>}
        <ul className="divide-y divide-white/[0.05] text-sm">
          {list.map((t) => (
            <li key={t.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
              <div><p className="text-white">{t.name}</p><p className="text-xs text-silver-400">{t.category} · {t.language}</p></div>
              <Badge tone={tone(t.status)}>{t.status}</Badge>
            </li>
          ))}
          {templates.ok && !list.length && <li className="py-2.5 text-silver-600">No templates yet.</li>}
        </ul>
      </section>
    </>
  );
}
