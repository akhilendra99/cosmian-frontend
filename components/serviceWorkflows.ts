interface WorkflowStep {
  label: string;
  description: string;
  focus: [number, number];
}

// Focus coordinates are percentages of the corresponding illustration.
export const serviceWorkflows: Record<string, WorkflowStep[]> = {
  "ai-solutions": [
    { label: "Connect", description: "Connect documents, business data and tools to the AI workflow.", focus:[17,55] },
    { label: "Reason", description: "Retrieve relevant context and let the model work through the request.", focus:[50,42] },
    { label: "Respond", description: "Return a grounded answer or pass the next action to a connected tool.", focus:[82,57] },
  ],
  "product-engineering": [
    { label: "Model", description: "Map the business entities and relationships that shape the data layer.", focus:[49,72] },
    { label: "Integrate", description: "Define API contracts between the product and the systems it depends on.", focus:[49,52] },
    { label: "Build", description: "Bring the data and APIs together in a working product for users.", focus:[49,31] },
  ],
  "web-mobile": [
    { label: "Design", description: "Shape the primary user journey around content, navigation and screen size.", focus:[38,42] },
    { label: "Adapt", description: "Adapt the same journey to touch targets, gestures and smaller screens.", focus:[77,61] },
    { label: "Validate", description: "Check the experience across devices, inputs and viewport sizes.", focus:[60,64] },
  ],
  "cloud-devops": [
    { label: "Build", description: "Package application changes into a repeatable build.", focus:[21,72] },
    { label: "Test", description: "Run automated checks before promoting a release.", focus:[49,72] },
    { label: "Deploy", description: "Promote the tested build to its target environment and monitor the rollout.", focus:[78,72] },
  ],
};
