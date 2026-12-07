import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import html from "../screens/development.html?raw";

export const Route = createFileRoute("/development")({
  head: () => ({
    meta: [
      { title: "Personal Development | Agota Csaszar" },
      { name: "description", content: "Explore personal development sessions, CV writing, interview preparation and reflexology." },
      { property: "og:title", content: "Personal Development | Agota Csaszar" },
      { property: "og:description", content: "Explore personal development sessions, CV writing, interview preparation and reflexology." },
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
