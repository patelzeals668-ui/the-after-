export type CompanyIdentity = {
  name: string;
  tagline: string;
  url: string;
  description: string;
  mission: string;
  vision: string;
  social: Partial<Record<"linkedin" | "twitter" | "github", string>>;
};

export type Company = CompanyIdentity & {
  engineeringPhilosophy: string;
  coreValues: { title: string; text: string }[];
  developmentMethodology: string[];
  qualityStandards: string[];
  contact: { email?: string; phone?: string; address?: string };
  leadership?: { name: string; role: string }[];
};
