import type { StaticImageData } from "next/image";
import engineers from "@/public/images/hero.jpg";
import collaboration from "@/public/images/about.jpg";
import workplace from "@/public/images/office.jpg";
import infrastructure from "@/public/images/cloud.jpg";
import manufacturing from "@/public/images/manufacturing.jpg";
import commerce from "@/public/images/ecommerce.jpg";
import finance from "@/public/images/fintech.jpg";
import healthcare from "@/public/images/healthcare.jpg";

type Photo = { image: StaticImageData; alt: string; position?: string };
export const photos = {
  engineers: { image: engineers, alt: "Developers working at computer monitors in an office", position: "64% center" },
  collaboration: { image: collaboration, alt: "People collaborating around laptops at a shared table", position: "center" },
  workplace: { image: workplace, alt: "A spacious open-plan workplace with rows of desks", position: "center" },
  infrastructure: { image: infrastructure, alt: "Physical server racks with network cabling and indicator lights", position: "center" },
  manufacturing: { image: manufacturing, alt: "An engineer working at a laptop beside industrial machinery", position: "58% center" },
  commerce: { image: commerce, alt: "A customer paying for a purchase at a retail counter", position: "center" },
  finance: { image: finance, alt: "A laptop displaying charts and a business analytics dashboard", position: "center" },
  healthcare: { image: healthcare, alt: "A healthcare worker holding a mobile phone", position: "center" },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
export function studyPhoto(slug: string): PhotoKey {
  switch (slug) {
    case "commerce-platform": return "commerce";
    case "document-workflow": return "engineers";
    case "connected-operations": return "manufacturing";
    default: return "workplace";
  }
}
export function servicePhoto(id: string): PhotoKey {
  switch (id) {
    case "cloud-devops": return "infrastructure";
    case "ai-automation": return "manufacturing";
    case "product-design": return "collaboration";
    case "web-mobile": return "commerce";
    case "it-consulting": return "workplace";
    default: return "engineers";
  }
}
export const industryPhotos: Partial<Record<string, PhotoKey>> = {
  healthcare: "healthcare", fintech: "finance", ecommerce: "commerce", manufacturing: "manufacturing",
};
