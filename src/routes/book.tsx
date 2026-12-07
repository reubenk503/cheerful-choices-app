import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import html from "../screens/book.html?raw";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "Request a Session | Agota Csaszar" },
      { name: "description", content: "Send an enquiry about teaching or personal development sessions with your preferred availability." },
      { property: "og:title", content: "Request a Session | Agota Csaszar" },
      { property: "og:description", content: "Send an enquiry about teaching or personal development sessions with your preferred availability." },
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
