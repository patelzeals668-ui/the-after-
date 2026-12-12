import type { CaseStudy } from "@/types/case-study";
import commerceImage from "@/public/images/ecommerce.jpg";
import operationsImage from "@/public/images/meeting.jpg";
import workflowImage from "@/public/images/ai.jpg";
import connectedImage from "@/public/images/manufacturing.jpg";

const concept = (
  item: Omit<
    CaseStudy,
    | "status"
    | "projectStatus"
    | "verifiedOutcomes"
    | "verifiedMetrics"
    | "outcome"
    | "coverImage"
    | "executiveSummary"
    | "projectOverview"
    | "businessChallenge"
    | "engineeringSolution"
    | "architectureHighlights"
    | "keyDeliverables"
    | "supportingMedia"
  >,
): CaseStudy => ({
  ...item,
  status: "Illustrative concept",
  projectStatus: "Illustrative concept",
  outcome: item.summary,
  coverImage: item.image,
  executiveSummary: item.summary,
  projectOverview: item.overview,
  businessChallenge: item.challenge,
  engineeringSolution: item.solution,
  architectureHighlights: item.architecture,
  keyDeliverables: item.deliverables,
  verifiedOutcomes: [],
  verifiedMetrics: [],
  supportingMedia: [],
});

export const caseStudies: CaseStudy[] = [
  concept({
    slug: "commerce-platform",
    title: "Composable commerce platform",
    industry: "E-commerce",
    category: "E-commerce",
    summary: "An illustrative approach to connecting catalogue, checkout, and fulfilment workflows.",
    image: commerceImage,
    overview: "A concept study in structuring a commerce experience around clear service boundaries and maintainable interfaces.",
    challenge: ["Keep product information consistent across channels", "Make checkout steps clear", "Coordinate fulfilment updates"],
    solution: ["Separate storefront and commerce services", "Define explicit integration contracts", "Design observable order events"],
    architecture: ["Responsive storefront", "Commerce API", "Order workflow", "Inventory and fulfilment integrations"],
    technologyStack: ["Next.js", "TypeScript", "REST APIs", "PostgreSQL"],
    deliverables: ["Reference architecture", "User journey outline", "Integration boundary map"],
    featured: true,
    relatedServices: ["custom-software", "web-mobile", "product-design"],
  }),
  concept({
    slug: "operations-workbench",
    title: "Operations workbench",
    industry: "Business systems",
    category: "Business systems",
    summary: "An illustrative workspace for bringing operational tasks and information into one view.",
    image: operationsImage,
    overview: "A concept for reducing context switching across internal workflows without making claims about a real deployment.",
    challenge: ["Information is spread across tools", "Teams need clear task ownership", "Access depends on role and context"],
    solution: ["Create a task-focused interface", "Integrate existing systems through APIs", "Make user permissions explicit"],
    architecture: ["Web application", "Identity boundary", "Integration services", "Operational data store"],
    technologyStack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    deliverables: ["Workflow map", "Interface prototype", "Integration plan"],
    featured: true,
    relatedServices: ["custom-software", "product-design", "it-consulting"],
  }),
  concept({
    slug: "document-workflow",
    title: "Document workflow assistant",
    industry: "AI & automation",
    category: "AI & automation",
    summary: "An illustrative human-reviewed workflow for extracting structured information from documents.",
    image: workflowImage,
    overview: "A concept study exploring AI-assisted document processing with clear human review and evaluation steps.",
    challenge: ["Documents arrive in varied formats", "Extracted values need validation", "Sensitive content requires careful handling"],
    solution: ["Route documents through controlled processing", "Capture confidence and provenance", "Require human approval for uncertain results"],
    architecture: ["Document intake", "Processing orchestration", "Model or extraction service", "Review queue and audit trail"],
    technologyStack: ["Python", "LLM API integration", "Object storage", "PostgreSQL"],
    deliverables: ["Workflow diagram", "Evaluation plan", "Human review interface concept"],
    featured: true,
    relatedServices: ["ai-automation", "custom-software", "it-consulting"],
  }),
  concept({
    slug: "connected-operations",
    title: "Connected operations dashboard",
    industry: "Industrial systems",
    category: "Industrial systems",
    summary: "An illustrative monitoring interface for operational events and equipment data.",
    image: connectedImage,
    overview: "A concept for integrating operational data into a role-focused dashboard while respecting system boundaries.",
    challenge: ["Operational signals are distributed", "Teams need useful alerts", "Existing systems must remain reliable"],
    solution: ["Normalize incoming events", "Separate ingestion from dashboard workloads", "Provide clear status and alert context"],
    architecture: ["Data connectors", "Event processing", "Operational store", "Dashboard and alerting"],
    technologyStack: ["TypeScript", "Python", "Message queues", "Cloud services"],
    deliverables: ["Data flow outline", "Dashboard prototype", "Alerting considerations"],
    featured: false,
    relatedServices: ["cloud-devops", "custom-software", "ai-automation"],
  }),
];
