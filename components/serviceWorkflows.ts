interface WorkflowStep {
  label: string;
  description: string;
  pin: [number, number];
  focus: [number, number];
}

// Pin and focus coordinates are percentages of the corresponding illustration.
export const serviceWorkflows: Record<string, WorkflowStep[]> = {
  "ai-solutions": [
    { label: "Connect", description: "Connect documents, business data and tools to the AI workflow.", pin:[11,44], focus:[17,55] },
    { label: "Reason", description: "Retrieve relevant context and let the model work through the request.", pin:[50,19], focus:[50,42] },
    { label: "Respond", description: "Return a grounded answer or pass the next action to a connected tool.", pin:[89,44], focus:[82,57] },
  ],
  "product-engineering": [
    { label: "Model", description: "Map the business entities and relationships that shape the data layer.", pin:[31,72], focus:[49,72] },
    { label: "Integrate", description: "Define API contracts between the product and the systems it depends on.", pin:[68,51], focus:[49,52] },
    { label: "Build", description: "Bring the data and APIs together in a working product for users.", pin:[31,33], focus:[49,31] },
  ],
  "web-mobile": [
    { label: "Design", description: "Shape the primary user journey around content, navigation and screen size.", pin:[24,40], focus:[38,42] },
    { label: "Adapt", description: "Adapt the same journey to touch targets, gestures and smaller screens.", pin:[85,49], focus:[77,61] },
    { label: "Validate", description: "Check the experience across devices, inputs and viewport sizes.", pin:[56,77], focus:[60,64] },
  ],
  "cloud-devops": [
    { label: "Build", description: "Package application changes into a repeatable build.", pin:[21,54], focus:[21,72] },
    { label: "Test", description: "Run automated checks before promoting a release.", pin:[49,54], focus:[49,72] },
    { label: "Deploy", description: "Promote the tested build to its target environment and monitor the rollout.", pin:[78,54], focus:[78,72] },
  ],
};
