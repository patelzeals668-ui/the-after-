import type { StaticImageData } from "next/image";

export type CaseStudyStatus = "Illustrative concept" | "Prototype" | "In progress" | "Completed";
export type VerifiedMetric = { label: string; value: string; source: string };

export type CaseStudy = {
  slug: string;
  title: string;
  client?: string;
  industry: string;
  category: string;
  summary: string;
  outcome: string;
  image: StaticImageData;
  coverImage: StaticImageData;
  status: CaseStudyStatus;
  projectStatus: CaseStudyStatus;
  executiveSummary: string;
  overview: string;
  projectOverview: string;
  challenge: string[];
  businessChallenge: string[];
  solution: string[];
  engineeringSolution: string[];
  architecture: string[];
  architectureHighlights: string[];
  technologyStack: string[];
  deliverables: string[];
  keyDeliverables: string[];
  verifiedOutcomes: VerifiedMetric[];
  verifiedMetrics: VerifiedMetric[];
  businessImpact?: string;
  supportingMedia: { image: StaticImageData; alt: string }[];
  featured: boolean;
  relatedServices: string[];
};
