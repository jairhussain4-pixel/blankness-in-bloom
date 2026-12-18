import { createFileRoute } from "@tanstack/react-router";
import { receiveWhopWebhook } from "@/lib/whop-webhook.server";

export const Route = createFileRoute("/api/public/whop-webhook")({
  server: {
    handlers: {
      GET: () => Response.json({ configured: false, message: "Sales delivery setup pending" }),
      POST: ({ request }) => receiveWhopWebhook(request, process.env["WHOP_WEBHOOK_SECRET"]),
    },
  },
});