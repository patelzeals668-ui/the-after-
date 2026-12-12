export type Industry = {
  slug: string;
  name: string;
  text: string;
  overview: string;
  challenges: string[];
  requirements: string[];
  dataConsiderations: string[];
  solutions: string[];
  securityConsiderations: string[];
  complianceConsiderations: string;
  relatedServices: string[];
  relatedCaseStudies: string[];
  icon: import("lucide-react").LucideIcon;
};
