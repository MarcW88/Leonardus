const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "https://www.caricart.be");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ ok: false });
  try {
    const { subject, fields, attachments, lang } = req.body || {};
    const intro = lang === "nl" ? "Nieuwe aanvraag via caricart.be" : lang === "en" ? "New request via caricart.be" : "Nouvelle demande via caricart.be";
    const rows = Object.entries(fields || {})
      .map(([k, v]) =>
        `<tr><td style="padding:11px 14px;border-bottom:1px solid #33271e;color:#bcad9d;font-size:12px;letter-spacing:.4px;text-transform:uppercase;vertical-align:top;width:38%">${esc(k)}</td><td style="padding:11px 14px;border-bottom:1px solid #33271e;color:#efe1ca;font-size:14px;line-height:1.5">${esc(v).replace(/\n/g, "<br>")}</td></tr>`
      ).join("");
    const html = `<!doctype html><html><body style="margin:0;padding:0;background:#100d0b">
<div style="max-width:580px;margin:0 auto;padding:36px 20px;font-family:Georgia,'Times New Roman',serif">
  <div style="font-size:26px;color:#efe1ca">caric<span style="color:#dc9a62">’</span>art<span style="color:#dc9a62">.</span></div>
  <div style="height:1px;background:#5c4531;margin:14px 0 26px"></div>
  <div style="font-size:11px;letter-spacing:2.5px;text-transform:uppercase;color:#dc9a62;margin-bottom:10px">${esc(intro)}</div>
  <div style="font-size:23px;color:#efe1ca;margin-bottom:20px">${esc(subject)}</div>
  <table style="width:100%;border-collapse:collapse;background:#1d1814;border:1px solid #5c4531">${rows}</table>
  <div style="margin-top:16px;font-size:12px;color:#8a7660">${attachments && attachments.length ? attachments.length + " photo(s) jointe(s) à ce message." : ""}</div>
  <div style="margin-top:26px;padding-top:14px;border-top:1px solid #33271e;font-size:11px;color:#6b5b49">Formulaire du site — <a href="https://www.caricart.be" style="color:#dc9a62;text-decoration:none">www.caricart.be</a></div>
</div></body></html>`;
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + process.env.RESEND_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Caric'Art <onboarding@resend.dev>",
        to: [process.env.MAIL_TO || "marc.williame@hotmail.com"],
        reply_to: (fields && (fields["E-mail"] || fields["E-mailadres"] || fields["E-mail"])) || undefined,
        subject: "[Caric'Art] " + subject,
        html,
        attachments: (attachments || []).map((a) => ({ filename: a.name, content: a.b64 })),
      }),
    });
    if (!r.ok) return res.status(502).json({ ok: false, error: await r.text() });
    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(500).json({ ok: false, error: String(e) });
  }
}
