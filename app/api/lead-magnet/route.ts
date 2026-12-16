import { NextResponse } from "next/server";
import { magnetSchema } from "@/lib/validation";
import { clientIp, rateLimit, sameOrigin, clean } from "@/lib/security";
import { saveLead } from "@/lib/leads";

export const runtime = "nodejs";

// Lead magnet sign-ups are stored as ordinary form leads (no request row), so they appear in the admin
// Leads list and trigger the same n8n notification. The score and gaps give the first call its agenda.
export async function POST(req: Request) {
  if (!(await sameOrigin())) return NextResponse.json({ ok: false, error: "Invalid origin." }, { status: 403 });
  const ip = await clientIp();
  if (!(await rateLimit("magnet", ip, 5, 600))) {
    return NextResponse.json({ ok: false, error: "Too many attempts. Please try again in a few minutes." }, { status: 429 });
  }

  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 }); }

  const parsed = magnetSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
    return NextResponse.json({ ok: false, error: "Please check the highlighted fields.", fieldErrors }, { status: 422 });
  }
  const d = parsed.data;
  if (d.website || (d.startedAt && Date.now() - d.startedAt < 1500)) {
    return NextResponse.json({ ok: false, error: "Submission blocked. If you are human, please try again." }, { status: 400 });
  }

  const result = await saveLead(
    { name: clean(d.name, 120), email: d.email, service: "Lead magnet: Lead Response Scorecard",
      message: clean(`Completed the Lead Response Scorecard: ${d.score}/12. Gaps: ${d.gaps.map((g) => clean(g, 80)).join("; ") || "none"}.`, 4000),
      source: "form", consent: true, ip },
    { type: "none" },
  );
  if (!result.ok) return NextResponse.json({ ok: false, saved: false }, { status: 503 });
  return NextResponse.json({ ok: true, saved: true });
}
