import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import html from "../screens/coaching.html?raw";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Agota Csaszar | Teaching & Personal Development" },
      { name: "description", content: "Private teaching and personal development with Agota Csaszar and Carl Hawkes." },
      { property: "og:title", content: "Agota Csaszar | Teaching & Personal Development" },
      { property: "og:description", content: "Private teaching and personal development with Agota Csaszar and Carl Hawkes." },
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
