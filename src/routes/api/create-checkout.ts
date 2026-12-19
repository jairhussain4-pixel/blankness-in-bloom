import { createFileRoute } from "@tanstack/react-router";
import { receiveCreateCheckout } from "@/lib/create-checkout.server";

export const Route = createFileRoute("/api/create-checkout")({
  server: { handlers: {
    POST: ({ request }) => receiveCreateCheckout(request, process.env["WHOP_API_KEY"]),
  } },
});
