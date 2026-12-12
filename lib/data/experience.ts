// Presentation-only mapping to the existing service catalogue. No client or outcome claims.
export const experienceModes = [
  { id: "custom-software", label: "Build a system", layer: "Application", color: "#77d6ff", outcome: "Connect your business workflows in one dependable application." },
  { id: "web-mobile", label: "Launch a product", layer: "Experience", color: "#b4e7fb", outcome: "Give customers a clear, responsive digital experience." },
  { id: "cloud-devops", label: "Scale operations", layer: "Infrastructure", color: "#91a9e8", outcome: "Create repeatable deployments and better operational visibility." },
  { id: "ai-automation", label: "Automate work", layer: "Intelligence", color: "#c5b1ff", outcome: "Reduce repetitive tasks with controlled, human-reviewed workflows." },
  { id: "product-design", label: "Design an experience", layer: "Design", color: "#f5c8a2", outcome: "Turn complex tasks into intuitive, usable interfaces." },
  { id: "it-consulting", label: "Plan the architecture", layer: "Foundation", color: "#9ad8c9", outcome: "Make technical choices and system boundaries understandable." },
] as const;

export type ExperienceMode = (typeof experienceModes)[number];
