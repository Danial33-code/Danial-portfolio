import { SITE } from "../lib/site";

export default function sitemap() {
  // Add more routes here if you create them.
  const routes = [""];
  const now = new Date();

  return routes.map((path) => ({
    url: `${SITE.url}/${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1.0 : 0.7,
  }));
}
