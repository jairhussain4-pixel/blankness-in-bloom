import { createFileRoute } from "@tanstack/react-router";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Página branca" },
      { name: "description", content: "Uma página branca, sem conteúdo." },
      { property: "og:title", content: "Página branca" },
      { property: "og:description", content: "Uma página branca, sem conteúdo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return <main aria-label="Página branca" className="min-h-screen bg-background" />;
}
