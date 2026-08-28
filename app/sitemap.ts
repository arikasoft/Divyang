import type {
  MetadataRoute,
} from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://ajmsbihar.org";

  const pages = [
    "",
    "/about",
    "/services",
    "/schemes",
    "/documents",
    "/contact",
    "/register",
    "/login",
    "/apply",
    "/application-status",
    "/verification",
  ];

  return pages.map(
    (path) => ({
      url:
        `${baseUrl}${path}`,

      lastModified:
        new Date(),

      changeFrequency:
        path === ""
          ? "daily"
          : "weekly",

      priority:
        path === ""
          ? 1
          : 0.7,
    })
  );
}