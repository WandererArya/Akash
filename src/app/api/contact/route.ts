import { Resend } from "resend";
import { contactPage } from "@/content/authority";

/**
 * Contact / audit enquiries → email notification via Resend.
 * Required env: RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL
 * (the from-address domain must be verified in Resend).
 */

const MAX = 5000;
const allowedImprove = new Set(contactPage.form.improve);
const clean = (v: unknown, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: silently accept bot submissions without sending anything.
  if (clean(body.company_site)) return Response.json({ ok: true });

  const name = clean(body.name, 120);
  const business = clean(body.business, 160);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 60);
  const website = clean(body.website, 300);
  const achieve = clean(body.achieve, MAX);
  const blocker = clean(body.blocker, MAX);
  const topic = clean(body.topic, 120);
  const improve = Array.isArray(body.improve) ? body.improve.filter((v): v is string => typeof v === "string" && allowedImprove.has(v)) : [];

  if (!name || !business || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Missing required fields" }, { status: 422 });
  }

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    console.error("Contact form: email environment variables are not configured.");
    return Response.json({ error: "Email delivery is not configured" }, { status: 503 });
  }

  const rows: [string, string][] = [
    ["Request", topic || "General enquiry"],
    ["Name", name],
    ["Business", business],
    ["Email", email],
    ["Phone", phone],
    ["Website", website],
    [contactPage.form.improveLabel, improve.join(", ")],
    [contactPage.form.achieveLabel, achieve],
    [contactPage.form.blockerLabel, blocker],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v || "—"}`).join("\n\n");
  const html = rows.map(([k, v]) => `<p><strong>${esc(k)}</strong><br>${esc(v || "—").replace(/\n/g, "<br>")}</p>`).join("");

  const resend = new Resend(RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: CONTACT_FROM_EMAIL,
    to: CONTACT_TO_EMAIL,
    replyTo: email,
    subject: `${topic || "New enquiry"} — ${business}`,
    text,
    html,
  });
  if (error) {
    console.error("Contact form: Resend error", error);
    return Response.json({ error: "Could not send" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
