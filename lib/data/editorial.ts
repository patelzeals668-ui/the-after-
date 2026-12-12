// Original art direction for THE AFTER. Visuals depict proposed concepts, never client deployments.
export const worlds = [
  { title: "Build better.", label: "01 / Product engineering", description: "From the first interface to the services behind it, build software that belongs to your business.", service: "custom-software-development", color: "#d5c5a4" },
  { title: "Work smarter.", label: "02 / AI & automation", description: "Make repeated work simpler, with intelligent workflows and a clear place for human judgment.", service: "ai-automation", color: "#a9ad91" },
  { title: "Think beyond.", label: "03 / Cloud & architecture", description: "Connect the systems you depend on, and make the next stage of your growth easier to manage.", service: "cloud-devops", color: "#bf8b70" },
] as const;

export const artKinds = ["commerce", "operations", "documents", "industrial"] as const;
export type ArtKind = (typeof artKinds)[number];
export function artFor(slug: string): ArtKind {
  if (slug === "commerce-platform") return "commerce";
  if (slug === "document-workflow") return "documents";
  if (slug === "connected-operations") return "industrial";
  return "operations";
}
