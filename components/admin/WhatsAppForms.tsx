"use client";
import { useActionState, useState } from "react";
import { sendWhatsApp, createTemplate } from "@/app/admin/(protected)/whatsapp/actions";
import type { ActionState } from "@/app/admin/actions";
import type { WaTemplate } from "@/lib/whatsapp";
import { bodyVars, varsProblem } from "@/lib/whatsapp-vars";

const field = "w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-sm text-white placeholder:text-silver-600 focus:border-cyan/50 focus:outline-none";
const label = "mb-1.5 block text-xs font-medium text-silver-400";

function Result({ s }: { s: ActionState }) {
  if (s.error) return <p role="alert" className="rounded-lg bg-rose-400/10 p-3 text-sm text-rose-200">{s.error}</p>;
  if (s.ok) return <p role="status" className="rounded-lg bg-emerald-400/10 p-3 text-sm text-emerald-200">{s.message}</p>;
  return null;
}

export function SendMessageForm({ templates }: { templates: WaTemplate[] }) {
  const [s, action, pending] = useActionState<ActionState, FormData>(sendWhatsApp, {});
  const [kind, setKind] = useState<"template" | "text">("template");
  const approved = templates.filter((t) => t.status === "APPROVED");
  const [tplId, setTplId] = useState(approved[0]?.id ?? "");
  const tpl = approved.find((t) => t.id === tplId);
  const tplBody = tpl?.components?.find((c) => c.type === "BODY")?.text ?? "";
  const vars = bodyVars(tplBody);
  return (
    <form action={action} className="space-y-4">
      <div><label className={label} htmlFor="to">Customer WhatsApp number (with country code)</label>
        <input id="to" name="to" className={field} placeholder="923001234567" inputMode="tel" required /></div>
      <fieldset className="flex gap-2"><legend className={label}>Message type</legend>
        {(["template", "text"] as const).map((k) => (
          <label key={k} className={`cursor-pointer rounded-lg px-3 py-1.5 text-sm ${kind === k ? "bg-white text-night-950" : "bg-white/[0.04] text-silver"}`}>
            <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} className="sr-only" />
            {k === "template" ? "Template (starts a conversation)" : "Text reply (within 24 h)"}
          </label>
        ))}
      </fieldset>
      {kind === "template" ? (
        <div><label className={label} htmlFor="template">Approved template</label>
          <select id="template" className={field} value={tplId} onChange={(e) => setTplId(e.target.value)}>
            {approved.map((t) => <option key={t.id} value={t.id}>{t.name} ({t.language})</option>)}
          </select>
          <input name="template" type="hidden" value={tpl?.name ?? ""} />
          <input name="language" type="hidden" value={tpl?.language ?? "en_US"} />
          {!approved.length && <p className="mt-1 text-xs text-amber-200">No approved templates yet.</p>}
          {tplBody && <p className="mt-2 whitespace-pre-line rounded-lg bg-white/[0.03] p-3 text-xs text-silver">{tplBody}</p>}
          {vars.map((n) => (
            <div key={`${tplId}-${n}`} className="mt-3"><label className={label} htmlFor={`p_${n}`}>Value for {`{{${n}}}`}</label>
              <input id={`p_${n}`} name={`p_${n}`} className={field} required maxLength={1024} /></div>
          ))}
        </div>
      ) : (
        <div><label className={label} htmlFor="text">Message</label>
          <textarea id="text" name="text" rows={4} className={field} placeholder="Hello! Your appointment is confirmed for Monday at 17:00." /></div>
      )}
      <Result s={s} />
      <button className="btn-primary" disabled={pending}>{pending ? "Sending…" : "Send WhatsApp message"}</button>
    </form>
  );
}

export function CreateTemplateForm() {
  const [s, action, pending] = useActionState<ActionState, FormData>(createTemplate, {});
  const [body, setBody] = useState("");
  const vars = bodyVars(body);
  const problem = varsProblem(body);
  return (
    <form action={action} className="space-y-4">
      <div><label className={label} htmlFor="name">Template name</label>
        <input id="name" name="name" className={field} placeholder="appointment_reminder" pattern="[a-z0-9_]+" required /></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className={label} htmlFor="category">Category</label>
          <select id="category" name="category" className={field}><option value="UTILITY">Utility</option><option value="MARKETING">Marketing</option></select></div>
        <div><label className={label} htmlFor="tlang">Language</label>
          <select id="tlang" name="language" className={field}><option value="en_US">English (US)</option><option value="en">English</option><option value="sl">Slovenian</option><option value="hr">Croatian</option><option value="it">Italian</option><option value="ur">Urdu</option></select></div>
      </div>
      <div><label className={label} htmlFor="body">Message text</label>
        <textarea id="body" name="body" rows={4} className={field} required value={body} onChange={(e) => setBody(e.target.value)} placeholder="Hello {{1}}, this is a reminder of your appointment on {{2}}. Reply here if you need to change it." />
        <p className="mt-1 text-xs text-silver-600">Use {"{{1}}"}, {"{{2}}"} … for values that change per customer.</p>
        {problem && <p className="mt-1 text-xs text-amber-200">{problem}</p>}</div>
      {vars.map((n) => (
        <div key={n}><label className={label} htmlFor={`ex_${n}`}>Example for {`{{${n}}}`} (shown to Meta for review)</label>
          <input id={`ex_${n}`} name={`ex_${n}`} className={field} required maxLength={200} placeholder={n === 1 ? "Ana" : n === 2 ? "Monday 10 November at 17:00" : ""} /></div>
      ))}
      <Result s={s} />
      <button className="btn-primary" disabled={pending}>{pending ? "Submitting…" : "Create template"}</button>
    </form>
  );
}
