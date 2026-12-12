import { caseStudies } from "@/lib/data/case-studies";
import { industries } from "@/lib/data/industries";
import { services } from "@/lib/data/services";
import {
  companyCapabilities,
  companyProfile,
  contactEmail,
  footerLinks,
  navLinks,
  processSteps,
  site,
  stats,
  testimonials,
  trustedBy,
  values,
} from "@/lib/data/company";

export { caseStudies, industries, services };
export {
  companyCapabilities,
  companyProfile,
  contactEmail,
  footerLinks,
  navLinks,
  processSteps,
  site,
  stats,
  testimonials,
  trustedBy,
  values,
};
export type Service = (typeof services)[number];
export type CaseStudy = (typeof caseStudies)[number];
export type Industry = (typeof industries)[number];
export type { Company, CompanyIdentity } from "@/types/company";
