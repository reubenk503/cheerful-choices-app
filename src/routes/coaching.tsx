import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import html from "../screens/coaching.html?raw";

export const Route = createFileRoute("/coaching")({
  head: () => ({
    meta: [
      { title: "Teaching | Agota Csaszar" },
      { name: "description", content: "Explore private and corporate teaching in English, chemistry and mathematics." },
      { property: "og:title", content: "Teaching | Agota Csaszar" },
      { property: "og:description", content: "Explore private and corporate teaching in English, chemistry and mathematics." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  server: {
    handlers: {
      GET: () =>
        new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } }),
    },
  },
  component: ScreenFrame,
});

function ScreenFrame() {
  useEffect(() => {
    document.open();
    document.write(html.replace(/<head>/i, "<head><base target=\"_self\">"));
    document.close();
  }, []);

  return <div style={{ minHeight: "100vh", background: "#fbf9f8" }} />;
}
