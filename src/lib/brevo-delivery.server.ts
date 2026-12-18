import { z } from "zod";
import type { FetchLike } from "./sales-delivery.server";

const BREVO_EMAIL_URL = "https://api.brevo.com/v3/smtp/email";
const DOWNLOAD_PAGE_URL = "https://blankness-in-bloom.lovable.app/download.html";
const DELIVERY_TIMEOUT_MS = 10_000;

export const BREVO_EMAIL_SUBJECT =
  "Your Personalized Christmas Storybook Bundle is Ready to Download!";

export interface BrevoEmailPayload {
  recipientEmail: string;
  recipientName?: string | null;
  childName?: string | null;
  char?: string | null;
  from?: string | null;
  apiKey?: string | undefined;
  senderEmail?: string | undefined;
}

const text = z.string().nullish();
const brevoSourceSchema = z.object({
  customer_email: text,
  user: z.object({ email: text, name: text, username: text }).nullish(),
  billing_address: z.object({ name: text }).nullish(),
  metadata: z.record(z.string(), z.unknown()).nullish(),
});

function pickMetadataText(
  metadata: Record<string, unknown> | null | undefined,
  keys: readonly string[],
): string | null {
  if (!metadata) return null;
  for (const key of keys) {
    const raw = metadata[key];
    if (typeof raw === "string" && raw.trim()) return raw.trim();
  }
  return null;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** Builds the buyer download URL and forwards saved personalization metadata when available. */
export function buildBrevoDownloadUrl(params: {
  childName?: string | null;
  char?: string | null;
  from?: string | null;
}): string {
  const url = new URL(DOWNLOAD_PAGE_URL);
  if (params.childName?.trim()) url.searchParams.set("name", params.childName.trim().slice(0, 18));
  if (params.char?.trim()) url.searchParams.set("char", params.char.trim().slice(0, 40));
  if (params.from?.trim()) url.searchParams.set("from", params.from.trim().slice(0, 60));
  return url.toString();
}

/** Extracts recipient email and optional book personalization from a Whop payment payload. */
export function extractBrevoEmailPayload(
  data: unknown,
  creds: { apiKey?: string | undefined; senderEmail?: string | undefined },
): BrevoEmailPayload {
  const parsed = brevoSourceSchema.safeParse(data);
  if (!parsed.success) {
    return { recipientEmail: "", apiKey: creds.apiKey, senderEmail: creds.senderEmail };
  }
  const payment = parsed.data;
  const recipientEmail = (payment.customer_email ?? payment.user?.email ?? "").trim().toLowerCase();
  const recipientName = (
    payment.billing_address?.name ??
    payment.user?.name ??
    payment.user?.username ??
    ""
  ).trim();
  const meta = payment.metadata;
  return {
    recipientEmail,
    recipientName: recipientName || null,
    childName: pickMetadataText(meta, ["name", "child_name", "childName"]),
    char: pickMetadataText(meta, ["variant", "char", "character"]),
    from: pickMetadataText(meta, ["from", "dedication"]),
    apiKey: creds.apiKey,
    senderEmail: creds.senderEmail,
  };
}

function buildBrevoHtmlContent(downloadUrl: string, childName?: string | null): string {
  const safeUrl = escapeHtml(downloadUrl);
  const safeChild = childName?.trim() ? escapeHtml(childName.trim()) : null;
  const greeting = safeChild
    ? `Thank you for creating <strong>The Night ${safeChild} Saved Christmas</strong>!`
    : `Thank you for purchasing <strong>The Night Your Child Saved Christmas</strong>!`;

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(BREVO_EMAIL_SUBJECT)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#FBF5E6;font-family:Arial,Helvetica,sans-serif;color:#2D2621;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#FBF5E6;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#FFFFFF;border:1px solid #E5D4AD;border-radius:14px;overflow:hidden;">
            <tr>
              <td style="background-color:#1C4D34;padding:20px 24px;text-align:center;color:#FBF5E6;">
                <p style="margin:0;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#F4CD6E;font-weight:700;">Christmas Storybook</p>
                <h1 style="margin:8px 0 0;font-size:24px;line-height:1.25;color:#FFFFFF;">Your Personalized Christmas Bundle is Ready!</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:28px 24px;font-size:16px;line-height:1.6;color:#2D2621;">
                <p style="margin:0 0 16px;">${greeting}</p>
                <p style="margin:0 0 18px;">All 3 print-ready US Letter PDFs in your bundle are ready to download in seconds. You can confirm or update your child's name and character anytime on your download page:</p>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:0 0 22px;background-color:#FBF5E6;border:1px solid #E5D4AD;border-radius:10px;">
                  <tr>
                    <td style="padding:16px 18px;font-size:14px;line-height:1.65;">
                      <p style="margin:0 0 8px;"><strong style="color:#1C4D34;">1. Full-Color Personalized Storybook (9 Pages, PDF)</strong> — Personalized cover, dedication page, 6 illustrated story pages, and a keepsake "The End" page.</p>
                      <p style="margin:0 0 8px;"><strong style="color:#1C4D34;">2. Matching B&amp;W Coloring Book (8 Pages, PDF)</strong> — The same story in crisp black-and-white line art to print and color as many times as you like.</p>
                      <p style="margin:0;"><strong style="color:#1C4D34;">3. Official Santa's Helper Certificate (1 Page, PDF)</strong> — Signed by Santa and ready to print and frame.</p>
                    </td>
                  </tr>
                </table>
                <table role="presentation" cellspacing="0" cellpadding="0" width="100%" style="margin:0 0 22px;">
                  <tr>
                    <td align="center">
                      <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background-color:#AA2022;color:#FFFFFF;text-decoration:none;font-weight:700;font-size:16px;padding:15px 28px;border-radius:10px;">Download Your 3 PDFs Now</a>
                    </td>
                  </tr>
                </table>
                <p style="margin:0 0 8px;font-size:13px;color:#5B5045;">If the button doesn't open, copy and paste this link into your browser:</p>
                <p style="margin:0;font-size:13px;word-break:break-all;"><a href="${safeUrl}" style="color:#1C4D34;">${safeUrl}</a></p>
              </td>
            </tr>
            <tr>
              <td style="background-color:#F6EBD2;padding:14px 24px;text-align:center;font-size:12px;color:#5B5045;">
                Instant Digital PDF Bundle &middot; Print at home or read on any tablet
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function buildBrevoTextContent(downloadUrl: string, childName?: string | null): string {
  const title = childName?.trim()
    ? `The Night ${childName.trim()} Saved Christmas`
    : "The Night Your Child Saved Christmas";
  return [
    `Thank you for purchasing ${title}!`,
    "",
    "Your 3 US Letter PDFs are ready to download:",
    "- Full-Color Personalized Storybook (9 Pages, PDF)",
    "- Matching B&W Coloring Book (8 Pages, PDF)",
    "- Official Santa's Helper Certificate (1 Page, PDF)",
    "",
    `Download your bundle here: ${downloadUrl}`,
  ].join("\n");
}

/**
 * Sends the post-purchase delivery email via Brevo. Failures are caught and logged so email
 * oscillation never blocks the Whop 200 OK acknowledgement or fails UTMify/Meta delivery.
 */
export async function sendBrevoDeliveryEmail(
  payload: BrevoEmailPayload,
  fetchImpl: FetchLike = (input, init) => fetch(input, init),
): Promise<boolean> {
  try {
    const apiKey = (payload.apiKey ?? process.env["BREVO_API_KEY"] ?? "").trim();
    const senderEmail = (payload.senderEmail ?? process.env["BREVO_SENDER_EMAIL"] ?? "").trim();
    const recipientEmail = payload.recipientEmail.trim().toLowerCase();
    if (!apiKey || !senderEmail) {
      console.error("[brevo-delivery] Brevo email credentials not configured");
      return false;
    }
    if (!recipientEmail) {
      console.error("[brevo-delivery] Missing recipient email");
      return false;
    }
    const downloadUrl = buildBrevoDownloadUrl(payload);
    const recipientName = payload.recipientName?.trim();
    const response = await fetchImpl(BREVO_EMAIL_URL, {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify({
        sender: { name: "Christmas Storybook", email: senderEmail },
        to: [recipientName ? { email: recipientEmail, name: recipientName } : { email: recipientEmail }],
        subject: BREVO_EMAIL_SUBJECT,
        htmlContent: buildBrevoHtmlContent(downloadUrl, payload.childName),
        textContent: buildBrevoTextContent(downloadUrl, payload.childName),
      }),
      signal: AbortSignal.timeout(DELIVERY_TIMEOUT_MS),
    });
    if (response.ok) return true;
    console.error(`[brevo-delivery] Brevo rejected email with status ${response.status}`);
    return false;
  } catch (error) {
    console.error(
      `[brevo-delivery] Brevo request failed: ${error instanceof Error ? error.message : "unknown"}`,
    );
    return false;
  }
}
