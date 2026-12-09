type ApiRequest = {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
};
type ApiResponse = {
  setHeader(name: string, value: string): void;
  status(code: number): ApiResponse;
  json(body: unknown): void;
};

const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const env = (globalThis as typeof globalThis & { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {};
const SITE_URL = 'https://www.krishgupta.in';
// Best-effort per-instance throttling. For high-traffic production use, pair with a
// shared rate-limit store or provider-level protection.
const recentRequests = new Map<string, number[]>();


function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[char] as string));
}
function plain(value: unknown, max: number): string {
  return typeof value === 'string' ? value.replace(/[\r\n\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max) : '';
}
function validEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 254;
}
function emailShell(title: string, eyebrow: string, body: string, footer: string): string {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
  <body style="margin:0;padding:0;background:#171715;color:#f1ece3;font-family:Arial,Helvetica,sans-serif">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0">A message from Krish Gupta’s portfolio contact form.</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;background:#171715;padding:28px 12px">
  <tr><td align="center">
    <table role="presentation" width="620" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:620px;background:#24211d;border:1px solid #4a4137;border-collapse:separate;border-spacing:0">
      <tr><td style="height:4px;background:#ed8e6d;font-size:0;line-height:0">&nbsp;</td></tr>
      <tr><td style="padding:30px 34px 10px">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr>
          <td style="font-size:13px;font-weight:700;letter-spacing:1.5px;color:#f1ece3">KG <span style="color:#8cb6a3">/</span> KRISH GUPTA</td>
          <td align="right" style="font-size:10px;letter-spacing:1.4px;color:#a49a8c">PORTFOLIO · CONTACT</td>
        </tr></table>
        <div style="margin-top:34px;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#ed8e6d">${eyebrow}</div>
        <h1 style="margin:12px 0 20px;font-size:30px;line-height:1.2;letter-spacing:-.6px;font-weight:600;color:#f1ece3">${title}</h1>
        ${body}
        <div style="margin:26px 0 24px">
          <a href="${SITE_URL}" style="display:inline-block;background:#ed8e6d;color:#ffffff;text-decoration:none;font-weight:700;padding:14px 19px;font-size:12px">VISIT PORTFOLIO&nbsp; ↗</a>
          <a href="https://www.linkedin.com/in/krish-gupta-11612327a/" style="display:inline-block;margin:12px 0 0 14px;color:#ed8e6d;text-decoration:none;font-size:12px">LinkedIn ↗</a>
        </div>
        <div style="height:1px;background:#4a4137;font-size:0;line-height:0">&nbsp;</div>
        <p style="margin:18px 0 0;color:#bdb3a6;font-size:12px;line-height:1.8">${footer}</p>
        <p style="margin:22px 0 0;color:#f1ece3;font-size:12px;font-weight:700">Krish Gupta</p>
        <p style="margin:4px 0 26px;color:#bdb3a6;font-size:11px">Data Science · Applied AI · Product &amp; Leadership · India</p>
      </td></tr>
      <tr><td style="padding:15px 34px;background:#1d1b18;border-top:1px solid #4a4137;color:#a49a8c;font-size:10px;line-height:1.6">Sent securely from the contact form at krishgupta.in. You can reply directly to this email to continue the conversation.</td></tr>
    </table>
    <p style="margin:18px 0 0;color:#a49a8c;font-size:10px;text-align:center">© Krish Gupta · ${new Date().getFullYear()}</p>
  </td></tr></table></body></html>`;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const origin = req.headers.origin;
  if (typeof origin === 'string') {
    try {
      const hostname = new URL(origin).hostname.toLowerCase();
      const allowed = hostname === 'krishgupta.in' || hostname === 'www.krishgupta.in' ||
        hostname === 'localhost';
      if (!allowed) return res.status(403).json({ error: 'Request origin not allowed.' });
    } catch {
      return res.status(403).json({ error: 'Invalid request origin.' });
    }
  }

  const forwarded = req.headers['x-forwarded-for'];
  const ip = (Array.isArray(forwarded) ? forwarded[0] : forwarded || 'unknown').split(',')[0].trim();
  const now = Date.now();
  const recent = (recentRequests.get(ip) || []).filter((stamp) => now - stamp < 10 * 60 * 1000);
  if (recent.length >= 5) return res.status(429).json({ error: 'Too many messages in a short period. Please try again later.' });
  recent.push(now);
  recentRequests.set(ip, recent);

  const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
  // Honeypot: quietly pretend success so basic bots do not learn the filter.
  if (plain(body.website, 300)) return res.status(200).json({ ok: true });

  const name = plain(body.name, 120);
  const email = plain(body.email, 254);
  const message = plain(body.message, 5000);
  if (!name || !validEmail(email) || !message || name.length > 120 || message.length > 5000) {
    return res.status(400).json({ error: 'Please provide a valid name, email address and message.' });
  }
  if (!env.RESEND_API_KEY || !env.CONTACT_TO_EMAIL || !env.CONTACT_FROM_EMAIL) {
    console.error('Contact email configuration is incomplete.');
    return res.status(503).json({ error: 'The contact service is temporarily unavailable. Please email me directly.' });
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br>');
  const from = env.CONTACT_FROM_EMAIL;
  const to = env.CONTACT_TO_EMAIL;
  const ackHtml = emailShell(
    `Thanks for reaching out, ${safeName}.`,
    'MESSAGE RECEIVED',
    `<p style="margin:0;color:#c8bdad;font-size:15px;line-height:1.8">Your message has made it to my inbox. I appreciate you taking the time to write.</p>
     <div style="margin-top:22px;padding:18px;border:1px solid #302a23;border-radius:10px;background:#100f0d">
     <div style="font-size:10px;letter-spacing:2px;color:#8cb6a3;text-transform:uppercase;margin-bottom:10px">A quick note</div>
     <p style="margin:0;color:#d8cebf;font-size:14px;line-height:1.8">I’ll review your enquiry and get back to you as soon as I can. You don’t need to submit it again.</p></div>`,
    `If your message is time-sensitive, you can whatsapp or call me at 9878449480.`
  );
  const notificationHtml = emailShell(
    `New portfolio enquiry`,
    'CONTACT FORM',
    `<p style="color:#c8bdad;font-size:14px;line-height:1.8"><strong style="color:#f6efe4">From:</strong> ${safeName}<br><strong style="color:#f6efe4">Email:</strong> ${safeEmail}</p>
     <div style="padding:20px;border:1px solid #302a23;border-radius:10px;background:#100f0d;color:#d8cebf;font-size:14px;line-height:1.8;overflow-wrap:anywhere">${safeMessage}</div>
     <p style="font-size:12px;color:#8e8170">Reply directly to this email to respond to ${safeName}.</p>`,
    'Received through the contact form on krishgupta.in.'
  );

  const send = async (payload: Record<string, unknown>) => {
    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.error('Resend API error:', response.status, JSON.stringify(data).slice(0, 1000));
      throw new Error('Email provider rejected the message');
    }
    return data;
  };

  try {
    const [ownerResult] = await Promise.all([
      send({
        from, to: [to], reply_to: email,
        subject: `Portfolio enquiry from ${name}`,
        html: notificationHtml,
        text: `New enquiry from ${name} (${email})\n\n${message}\n\nReply to: ${email}`,
      }),
      send({
        from, to: [email], reply_to: to,
        subject: 'Thanks for reaching out | Krish Gupta',
        html: ackHtml,
        text: `Hi ${name},\n\nThanks for reaching out through my portfolio. Your message has been received. I’ll review your enquiry and get back to you as soon as I can.\n\nKrish Gupta\n${SITE_URL}`,
      }),
    ]);
    return res.status(200).json({ ok: true, id: ownerResult?.id });
  } catch {
    return res.status(502).json({ error: 'Email delivery failed. Please try again or email me directly.' });
  }
}
