import { createFileRoute } from "@tanstack/react-router";
import { receiveWhopWebhook } from "@/lib/whop-webhook.server";

export const Route = createFileRoute("/api/public/whop-webhook")({
  server: {
    handlers: {
      GET: () => Response.json({ ok: true, message: "Whop sales endpoint. Signed POST requests only." }),
      POST: ({ request }) =>
        receiveWhopWebhook(request, {
          signingSecret: process.env["WHOP_WEBHOOK_SECRET"],
          utmifyToken: process.env["UTMIFY_API_TOKEN"],
          metaPixelId: process.env["META_PIXEL_ID"],
          metaCapiToken: process.env["META_CAPI_TOKEN"],
          brevoApiKey: process.env["BREVO_API_KEY"],
          brevoSenderEmail: process.env["BREVO_SENDER_EMAIL"],
        }),
    },
  },
});