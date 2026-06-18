import type { MetadataRoute } from "next"

export const dynamic = "force-static"

const BASE_URL = "https://netinyourarea.github.io/TBM"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/services", "/about", "/contact"],
        disallow: ["/api/", "/_next/", "/static/"],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  }
}
