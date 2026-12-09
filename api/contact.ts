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
  <body style="margin:0;padding:0;background:#f1efe9;color:#191b20;font-family:Arial,Helvetica,sans-serif;-webkit-text-size-adjust:100%;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">A message from Krish Gupta’s portfolio.</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;background:#f1efe9;padding:34px 12px;">
    <tr><td align="center">
      <table role="presentation" width="620" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:620px;border:1px solid #d9d5cc;border-collapse:separate;border-spacing:0;background:#fbfaf6;">
        <tr><td style="height:5px;background:#e45f42;font-size:0;line-height:0;">&nbsp;</td></tr>
        <tr><td style="background:#191b20;padding:25px 30px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr>
            <td valign="middle" style="font-size:13px;line-height:1.4;font-weight:700;letter-spacing:1.3px;color:#f4f1e9;">
              <span style="display:inline-block;padding:7px 8px;margin-right:9px;background:#e45f42;color:#ffffff;font-size:11px;letter-spacing:0;">KG</span>KRISH GUPTA
            </td>
            <td align="right" valign="middle" style="font-size:9px;letter-spacing:1.2px;color:#b5b4ad;">PERSONAL STUDIO&nbsp; / &nbsp;CONTACT</td>
          </tr></table>
        </td></tr>
        <tr><td style="padding:34px 30px 30px;">
          <p style="margin:0 0 12px;color:#e45f42;font-size:10px;line-height:1.4;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;">${eyebrow}</p>
          <h1 style="margin:0 0 20px;color:#191b20;font-size:30px;line-height:1.18;font-weight:700;letter-spacing:-.8px;">${title}</h1>
          ${body}
          <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:26px 0 25px;"><tr>
            <td style="background:#191b20;border-bottom:3px solid #e45f42;">
              <a href="${SITE_URL}" style="display:inline-block;padding:14px 18px;color:#ffffff;text-decoration:none;font-size:12px;line-height:1;font-weight:700;">VISIT PORTFOLIO&nbsp; ↗</a>
            </td>
            <td style="padding-left:17px;">
              <a href="https://www.linkedin.com/in/krish-gupta-11612327a/" style="color:#4565c8;text-decoration:none;font-size:12px;font-weight:700;">LinkedIn ↗</a>
            </td>
          </tr></table>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr><td style="height:1px;background:#dedbd2;font-size:0;line-height:0;">&nbsp;</td></tr></table>
          <p style="margin:18px 0 0;color:#71716d;font-size:12px;line-height:1.75;">${footer}</p>
          <p style="margin:22px 0 0;color:#191b20;font-size:13px;line-height:1.4;font-weight:700;">Krish Gupta</p>
          <p style="margin:5px 0 0;color:#71716d;font-size:11px;line-height:1.6;">Data Science / Software / Student Operations</p>
        </td></tr>
        <tr><td style="padding:16px 30px;background:#e8e6df;border-top:1px solid #d9d5cc;color:#77776f;font-size:10px;line-height:1.65;">
          Sent from the contact form at <a href="${SITE_URL}" style="color:#4565c8;text-decoration:none;">krishgupta.in</a>. You can reply directly to this email to continue the conversation.
        </td></tr>
      </table>
      <p style="margin:16px 0 0;color:#898981;font-size:10px;line-height:1.5;text-align:center;">© Krish Gupta · ${new Date().getFullYear()} · Punjab, India</p>
    </td></tr>
  </table></body></html>`;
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
    `<p style="margin:0;color:#555a55;font-size:15px;line-height:1.8">Thanks for getting in touch. Your message has reached my inbox, and I appreciate you taking the time to write.</p>
     <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top:22px;background:#f1efe9;border:1px solid #dedbd2;border-left:4px solid #4565c8;"><tr><td style="padding:17px 18px;">
       <p style="margin:0 0 8px;color:#4565c8;font-size:10px;line-height:1.4;font-weight:700;letter-spacing:1px;text-transform:uppercase;">WHAT HAPPENS NEXT</p>
       <p style="margin:0;color:#555a55;font-size:14px;line-height:1.75;">I’ll read through your note and reply by email as soon as I can. There’s no need to send it again.</p>
     </td></tr></table>`,
    `This is an automatic confirmation that your message was received successfully.`
  );
  const notificationHtml = emailShell(
    `New portfolio enquiry`,
    'CONTACT FORM',
    `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 18px;background:#f1efe9;border:1px solid #dedbd2;"><tr><td style="padding:15px 17px;color:#555a55;font-size:13px;line-height:1.8;">
       <strong style="color:#191b20;">NAME</strong>&nbsp;&nbsp; ${safeName}<br><strong style="color:#191b20;">EMAIL</strong>&nbsp;&nbsp; <a href="mailto:${safeEmail}" style="color:#4565c8;text-decoration:none;">${safeEmail}</a>
     </td></tr></table>
     <p style="margin:0 0 9px;color:#e45f42;font-size:10px;line-height:1.4;font-weight:700;letter-spacing:1.2px;">MESSAGE</p>
     <div style="padding:18px;border:1px solid #dedbd2;background:#fbfaf6;color:#444944;font-size:14px;line-height:1.8;overflow-wrap:anywhere;">${safeMessage}</div>
     <p style="margin:15px 0 0;font-size:12px;line-height:1.7;color:#71716d;">Reply directly to this email to respond to ${safeName}.</p>`,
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
