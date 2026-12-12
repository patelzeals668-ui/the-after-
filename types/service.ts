import type { LucideIcon } from "lucide-react";

export type Service = {
  id: string;
  slug: string;
  title: string;
  description: string;
  text: string;
  detailedDescription: string;
  benefits: string[];
  capabilities: string[];
  architecture: string[];
  deliverables: string[];
  technologyStack: Record<string, string[]>;
  technologies: string[];
  engagementDuration: string;
  engagementModels: string[];
  relatedIndustries: string[];
  relatedCaseStudies: string[];
  inquirySubject: string;
  icon: LucideIcon;
  tags: string[];
};
