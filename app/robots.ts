import type { MetadataRoute } from "next";
import { siteUrl } from "./site";

export default function robots(): MetadataRoute.Robots {
  // Allow crawling demo pages so crawlers can see the noindex directive.
  return {rules:{userAgent:"*",allow:"/"},sitemap:new URL("/sitemap.xml",siteUrl).href};
}
