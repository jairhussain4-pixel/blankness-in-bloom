import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/download")({
  head: () => ({
    meta: [
      { title: "Redirecting to Your Christmas Book Download…" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: DownloadRedirectPage,
});

function DownloadRedirectPage() {
  useEffect(() => {
    window.location.replace(`/download.html${window.location.search}`);
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#FBF5E6] px-4 text-center text-[#2D2621]">
      <div className="max-w-md rounded-2xl border border-[#ead9b5] bg-white p-6 shadow-sm">
        <h1 className="font-heading text-2xl text-[#1C4D34]">
          Taking you to your download page…
        </h1>
        <p className="mt-2 text-sm text-[#5b5045]">
          If you are not redirected automatically, tap the button below.
        </p>
        <a
          href="/download.html"
          className="mt-4 inline-block rounded-xl bg-[#AA2022] hover:bg-[#8E191B] px-5 py-3 text-sm font-bold text-white no-underline"
        >
          Open PDF Download Page
        </a>
      </div>
    </main>
  );
}
