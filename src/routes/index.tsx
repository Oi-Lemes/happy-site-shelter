import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Império dos Quadrinhos" },
      { name: "description", content: "Império dos Quadrinhos - sua loja de HQs." },
      { property: "og:title", content: "Império dos Quadrinhos" },
      { property: "og:description", content: "Império dos Quadrinhos - sua loja de HQs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { "http-equiv": "refresh", content: "0; url=/index.html" },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    window.location.replace("/index.html");
  }, []);
  return (
    <div style={{ padding: 24, fontFamily: "sans-serif" }}>
      Carregando… <a href="/index.html">Clique aqui se não for redirecionado.</a>
    </div>
  );
}
