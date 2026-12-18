/* Server-safe data for the /contact/ rebuild (approved comp 06). Copy is
   verbatim from the frozen comp; the recommendation templates follow the
   mockup's triage JS. Palette constants live in DESIGN.md (#A9B4C6
   secondary, #F4F6F9 primary), not the mockup's raw hex values. */

export type ContactFocus =
  | "AI Setup for My Business"
  | "New Website or Redesign"
  | "Website & SEO Audit"
  | "Monthly Care & Maintenance";

export type ContactBottleneck =
  | "Slow WhatsApp and lead replies"
  | "Outdated site with few enquiries"
  | "Poor Google search visibility"
  | "Manual admin and follow-ups";

export const contactFocusOptions: ContactFocus[] = [
  "AI Setup for My Business",
  "New Website or Redesign",
  "Website & SEO Audit",
  "Monthly Care & Maintenance",
];

export const contactBottleneckOptions: ContactBottleneck[] = [
  "Slow WhatsApp and lead replies",
  "Outdated site with few enquiries",
  "Poor Google search visibility",
  "Manual admin and follow-ups",
];

/* First-paint selections: the comp's frozen render shows the JS-derived
   recommendation for these defaults, not the static HTML placeholder. */
export const initialFocus: ContactFocus = "AI Setup for My Business";
export const initialBottleneck: ContactBottleneck =
  "Slow WhatsApp and lead replies";

export function buildRecommendation(
  focus: ContactFocus,
  bottleneck: ContactBottleneck
): string {
  switch (focus) {
    case "AI Setup for My Business":
      return `Start with a Starter Single-Workflow AI Setup (1 to 2 weeks) addressing "${bottleneck}" with human approval guardrails.`;
    case "New Website or Redesign":
      return `Start with a Website Scope Review (Foundation or Growth tier, 2 to 5 weeks) engineered to solve "${bottleneck}".`;
    case "Website & SEO Audit":
      return `Start with a low-friction Website & AI Readiness Audit to pinpoint exact technical and conversion fixes for "${bottleneck}".`;
    case "Monthly Care & Maintenance":
      return "Start with a Monthly Website Maintenance & Support plan to keep updates, uptime, backups, and SEO hygiene protected.";
  }
}

/* Derived from the same template engine the mockup's triage JS uses, so
   first paint matches the frozen comp's selection-derived banner. */
export const initialRecommendation = buildRecommendation(
  initialFocus,
  initialBottleneck
);

export function buildTriageWhatsAppMessage(
  focus: ContactFocus,
  bottleneck: ContactBottleneck
): string {
  return `Hello Web Growth, I would like a review for: ${focus}. My biggest bottleneck is: ${bottleneck}.`;
}

export type PostContactStep = {
  step: string;
  title: string;
  body: string;
};

export const postContactSteps: PostContactStep[] = [
  {
    step: "STEP 01 / WITHIN 24 HOURS",
    title: "No Pushy Sales Scripts",
    body: "We review your website or workflow bottleneck personally rather than handing you off to an automated sales sequence.",
  },
  {
    step: "STEP 02 / PRACTICAL OBSERVATIONS",
    title: "Written Observations First",
    body: "You receive clear, honest notes on what is hurting enquiries or wasting hours, and what we recommend fixing first.",
  },
  {
    step: "STEP 03 / CLEAR SCOPE",
    title: "Transparent Scope Before Commitment",
    body: "If you want us to build it, we confirm deliverables, fixed pricing, and a realistic timeline before any work begins.",
  },
];