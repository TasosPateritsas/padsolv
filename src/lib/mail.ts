import { site } from "@/config/site";

export type Mail = {
  subject: string;
  text: string;
  /** The visitor's address, so replying to the notification answers them. */
  replyTo?: string;
};

const RESEND_URL = "https://api.resend.com/emails";
const SENDER = `${site.name} website <forms@padsolv.com>`;

function oneLine(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

/** "a@x.com, b@y.com" into a clean list; falls back to the shared inbox, which forwards to the whole team. */
function recipients(value: string | undefined): string[] {
  const list = (value ?? "")
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
  return list.length > 0 ? list : [site.email];
}

/**
 * Sends a notification to the team through Resend (the padsolv.com domain is verified there).
 *
 * Needs the secret RESEND_API_KEY. MAIL_TO (comma-separated) overrides the recipient, which defaults to info@padsolv.com.
 * MAIL_API_URL overrides the endpoint, for tests only.
 *
 * Throws when it is not configured or Resend refuses, so callers show an error instead of a false "sent".
 */
export async function sendMail(mail: Mail): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("Mail is not configured: RESEND_API_KEY is missing");

  const response = await fetch(process.env.MAIL_API_URL ?? RESEND_URL, {
    method: "POST",
    headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: SENDER,
      to: recipients(process.env.MAIL_TO),
      subject: oneLine(mail.subject),
      text: mail.text,
      ...(mail.replyTo ? { reply_to: oneLine(mail.replyTo) } : {}),
    }),
  });

  if (!response.ok) {
    // Resend's error body names the problem (never contains our key); keep it short for the logs.
    const detail = (await response.text().catch(() => "")).slice(0, 200);
    throw new Error(`Resend answered ${response.status}: ${detail}`);
  }
}
