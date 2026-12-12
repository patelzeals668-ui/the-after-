export type ArchitectureLayer = {
  id: string;
  label: string;
  responsibility: string;
  color: string;
};

export const architectureLayers: ArchitectureLayer[] = [
  { id: "experience", label: "Experience", responsibility: "Interfaces and workflows people interact with.", color: "#00c2ff" },
  { id: "application", label: "Applications", responsibility: "Product behavior and domain-specific rules.", color: "#60a5fa" },
  { id: "integration", label: "Integration", responsibility: "APIs and connections between systems.", color: "#8b5cf6" },
  { id: "data", label: "Data & AI", responsibility: "Data storage, processing, and carefully scoped automation.", color: "#a78bfa" },
  { id: "platform", label: "Platform", responsibility: "Cloud runtime, delivery, security, and observability.", color: "#34d399" },
];
