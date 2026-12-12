import type { MetadataRoute } from "next";
import { site } from "@/lib/data/company";
import { caseStudies } from "@/lib/data/case-studies";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/about", "/services", "/work", "/industries", "/contact"];
  return [
    ...routes.map((path) => ({
      url: new URL(path, site.url).toString(),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.7,
    })),
    ...caseStudies.map((study) => ({
      url: new URL(`/work/${study.slug}`, site.url).toString(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
