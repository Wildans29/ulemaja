import type { MetadataRoute } from "next";
import { catalogItems } from "../invitations/registry";
import { siteUrl } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/","/templates",...catalogItems().map(item=>item.previewRoute)].map(path=>({url:new URL(path,siteUrl).href}));
}
