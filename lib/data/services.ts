import {
  BrainCircuit,
  Cloud,
  CodeXml,
  Lightbulb,
  Palette,
  Smartphone,
} from "lucide-react";
import type { Service } from "@/types/service";

const stacks: Record<string, Record<string, string[]>> = {
  "custom-software": {
    Frontend: ["React", "Next.js", "TypeScript"],
    Backend: ["Node.js", "Python", "REST APIs"],
    Database: ["PostgreSQL"],
    Testing: ["Unit testing", "Integration testing"],
    Integrations: ["Webhooks", "Third-party APIs"],
  },
  "web-mobile": {
    Frontend: ["React", "Next.js", "TypeScript"],
    Mobile: ["React Native", "Flutter"],
    Design: ["Responsive interfaces", "Design systems"],
    Testing: ["Accessibility checks", "End-to-end testing"],
  },
  "cloud-devops": {
    "Cloud and DevOps": ["AWS", "Azure", "Google Cloud", "Kubernetes", "CI/CD"],
    Backend: ["Node.js", "Python"],
    Testing: ["Deployment validation", "Infrastructure checks"],
    Integrations: ["Monitoring and observability"],
  },
  "ai-automation": {
    Backend: ["Python", "Node.js"],
    "AI and Machine Learning": ["LLM applications", "Model and API evaluation"],
    Database: ["Relational and document stores"],
    Integrations: ["Workflow automation", "Human review"],
  },
  "product-design": {
    Design: ["Product discovery", "Prototyping", "Design systems"],
    Frontend: ["Accessible interface patterns"],
    Testing: ["Usability evaluation", "Accessibility review"],
  },
  "it-consulting": {
    Architecture: ["System boundaries", "Integration patterns", "Modernization options"],
    "Cloud and DevOps": ["AWS", "Azure", "Google Cloud"],
    Testing: ["Risk-based validation"],
  },
};

function createService(
  input: Omit<Service, "text" | "technologyStack" | "technologies" | "inquirySubject">,
): Service {
  const technologyStack = stacks[input.id] ?? {};
  return {
    ...input,
    text: input.description,
    technologyStack,
    technologies: Object.values(technologyStack).flat(),
    inquirySubject: input.title,
  };
}

export const services: Service[] = [
  createService({
    id: "custom-software",
    slug: "custom-software-development",
    title: "Custom Software Development",
    description: "Purpose-built applications and business systems shaped around real workflows.",
    detailedDescription:
      "From internal tools to customer-facing platforms, custom software development starts with understanding the users, constraints, and outcomes that matter.",
    benefits: ["Fit software to existing workflows", "Make complex processes easier to manage", "Create a foundation that can evolve"],
    capabilities: ["Product discovery", "Web application engineering", "API and system integration", "Quality planning"],
    architecture: ["Accessible interface", "Application services", "Domain data model", "Deployment and observability"],
    deliverables: ["Product and technical requirements", "Architecture notes", "Application implementation", "Testing and handover"],
    engagementDuration: "Defined during discovery based on scope and dependencies.",
    engagementModels: ["Dedicated engineering collaboration", "Fixed-scope MVP", "Architecture and technical assessment"],
    relatedIndustries: ["SaaS and technology", "E-commerce", "Education"],
    relatedCaseStudies: ["commerce-platform", "operations-workbench"],
    icon: CodeXml,
    tags: ["Business systems", "SaaS", "Integrations"],
  }),
  createService({
    id: "web-mobile",
    slug: "web-mobile-development",
    title: "Web & Mobile Development",
    description: "Responsive web and mobile experiences designed for the people who use them.",
    detailedDescription:
      "Plan and build product interfaces that connect clear interaction design with reliable frontend engineering and service integration.",
    benefits: ["Improve task clarity", "Support multiple device sizes", "Create reusable interface patterns"],
    capabilities: ["Responsive web applications", "Mobile product engineering", "Design system implementation", "Frontend performance"],
    architecture: ["Interaction and visual system", "Web or mobile client", "API integration", "Analytics and testing"],
    deliverables: ["Experience flows", "Interface components", "Application screens", "Responsive and accessibility checks"],
    engagementDuration: "Defined after requirements and platform needs are understood.",
    engagementModels: ["Dedicated engineering collaboration", "Fixed-scope MVP"],
    relatedIndustries: ["E-commerce", "Healthcare", "Education", "Media and entertainment"],
    relatedCaseStudies: ["commerce-platform"],
    icon: Smartphone,
    tags: ["React", "Next.js", "Mobile"],
  }),
  createService({
    id: "cloud-devops",
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    description: "Cloud foundations and delivery automation designed for your operational needs.",
    detailedDescription:
      "Assess deployment and operations requirements, then shape cloud environments, delivery workflows, and observability to support the product lifecycle.",
    benefits: ["Make deployments repeatable", "Improve operational visibility", "Plan for reliability and change"],
    capabilities: ["Cloud architecture", "CI/CD workflows", "Infrastructure automation", "Monitoring and observability"],
    architecture: ["Cloud network and identity", "Application runtime", "Data services", "Deployment and monitoring"],
    deliverables: ["Cloud architecture outline", "Infrastructure configuration", "Build and deployment workflows", "Operational runbooks"],
    engagementDuration: "Depends on current infrastructure, target environment, and migration scope.",
    engagementModels: ["Dedicated engineering collaboration", "Architecture and technical assessment"],
    relatedIndustries: ["SaaS and technology", "Logistics", "Manufacturing"],
    relatedCaseStudies: ["connected-operations"],
    icon: Cloud,
    tags: ["Cloud", "CI/CD", "Observability"],
  }),
  createService({
    id: "ai-automation",
    slug: "ai-automation",
    title: "AI & Automation",
    description: "Practical AI and workflow automation explored with clear boundaries and human oversight.",
    detailedDescription:
      "Identify repetitive or information-heavy workflows where automation can help, then prototype, evaluate, and integrate suitable AI capabilities.",
    benefits: ["Reduce repetitive handling", "Make information easier to work with", "Evaluate AI use cases before scaling"],
    capabilities: ["AI product discovery", "LLM and API integrations", "Document workflow automation", "Human review design"],
    architecture: ["User workflow", "Orchestration and policy", "Model or service integration", "Evaluation and monitoring"],
    deliverables: ["Use-case assessment", "Prototype or integration plan", "Evaluation criteria", "Operational safeguards"],
    engagementDuration: "Depends on data readiness, integration needs, and evaluation scope.",
    engagementModels: ["Fixed-scope prototype", "Dedicated engineering collaboration", "Architecture and technical assessment"],
    relatedIndustries: ["SaaS and technology", "Finance", "Healthcare", "Manufacturing"],
    relatedCaseStudies: ["document-workflow"],
    icon: BrainCircuit,
    tags: ["AI integration", "Automation", "Evaluation"],
  }),
  createService({
    id: "product-design",
    slug: "product-design",
    title: "Product & UI/UX Design",
    description: "Research-informed product experiences, interface systems, and prototypes.",
    detailedDescription:
      "Translate user needs and business constraints into clear journeys, tested concepts, and accessible interface patterns ready for engineering.",
    benefits: ["Reduce uncertainty before implementation", "Align user needs with product goals", "Create consistent interaction patterns"],
    capabilities: ["Discovery workshops", "Journey and flow design", "Prototyping", "Design system foundations"],
    architecture: ["Research and context", "Information architecture", "Interaction model", "Reusable interface system"],
    deliverables: ["Experience maps", "Wireframes and prototypes", "Interface specifications", "Design tokens and components"],
    engagementDuration: "Set according to research depth, platform scope, and review cycles.",
    engagementModels: ["Fixed-scope discovery", "Product design collaboration"],
    relatedIndustries: ["E-commerce", "Education", "SaaS and technology"],
    relatedCaseStudies: ["commerce-platform", "operations-workbench"],
    icon: Palette,
    tags: ["Discovery", "Prototyping", "Design systems"],
  }),
  createService({
    id: "it-consulting",
    slug: "it-consulting",
    title: "IT Consulting & Architecture",
    description: "Technology guidance to clarify decisions, dependencies, and a practical delivery path.",
    detailedDescription:
      "Review product and platform needs, map existing constraints, and develop a decision-ready technical roadmap without assuming a specific vendor or solution.",
    benefits: ["Clarify technical trade-offs", "Prioritise modernization work", "Align delivery with business needs"],
    capabilities: ["Architecture reviews", "Technical discovery", "Modernization planning", "Vendor-neutral guidance"],
    architecture: ["Current-state review", "Risks and dependencies", "Target-state options", "Phased roadmap"],
    deliverables: ["Assessment findings", "Architecture options", "Prioritised recommendations", "Delivery roadmap"],
    engagementDuration: "Scoped after an initial review of systems and decision requirements.",
    engagementModels: ["Architecture and technical assessment", "Advisory collaboration"],
    relatedIndustries: ["SaaS and technology", "Finance", "Healthcare", "Logistics"],
    relatedCaseStudies: ["operations-workbench"],
    icon: Lightbulb,
    tags: ["Technical strategy", "Architecture", "Modernization"],
  }),
];
