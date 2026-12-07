import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { professorsHtml } from "../screens/professors-page";

export const Route = createFileRoute("/professors")({
  head: () => ({
    meta: [
      { title: "Professors & Qualifications | Agota Csaszar" },
      { name: "description", content: "Meet Agota Csaszar and Carl Hawkes and view their teaching and personal development certificates." },
      { property: "og:title", content: "Professors & Qualifications | Agota Csaszar" },
      { property: "og:description", content: "Meet Agota Csaszar and Carl Hawkes and view their teaching and personal development certificates." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  server: {
    handlers: {
      GET: () =>
        new Response(professorsHtml, { headers: { "content-type": "text/html; charset=utf-8" } }),
    },
  },
  component: ScreenFrame,
});

function ScreenFrame() {
  useEffect(() => {
    document.open();
    document.write(professorsHtml.replace(/<head>/i, "<head><base target=\"_self\">"));
    document.close();
  }, []);

  return <div style={{ minHeight: "100vh", background: "#fbf9f8" }} />;
}
