import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import atelierCss from "../atelier.css?url";
import { atelierMarkup } from "../lib/atelier-markup";
import { startAtelier } from "../lib/atelier-script";

const title = "Atelier Lumen | Votre site est un film";
const description =
  "Atelier Lumen crée des sites cinématographiques pour les entreprises. Votre maquette est 100 % gratuite. Offres dès 249 €.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#14110f" },
    ],
    links: [{ rel: "stylesheet", href: atelierCss }],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    startAtelier();
  }, []);
  return <div dangerouslySetInnerHTML={{ __html: atelierMarkup }} />;
}
