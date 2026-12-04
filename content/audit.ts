/* Free AI Workflow Audit: the offer behind /ai-workflow-audit. */

export const audit = {
  eyebrow: "Free AI Workflow Audit",
  headline: "Find the three workflows worth automating first.",
  intro:
    "A thirty-minute working session with a senior engineer. We map where your team's time goes, score the candidates, and leave you with a ranked shortlist, an estimate for each, and an honest view of what should stay manual. No pitch deck, no obligation.",
  stats: [
    { value: "30 min", label: "One working session" },
    { value: "3", label: "Ranked workflows to automate first" },
    { value: "Free", label: "No cost, no obligation" },
  ],
  deliverables: [
    {
      title: "Workflow map",
      body: "A clear picture of the repetitive work across your team, where it lives, and roughly what it costs each month.",
    },
    {
      title: "Scored shortlist",
      body: "Every candidate scored on frequency, structure, and measurability, so the ranking is defensible rather than a hunch.",
    },
    {
      title: "Estimates and timelines",
      body: "For the top three: what it would take to automate, how long it would run, and what it should return.",
    },
    {
      title: "What to leave alone",
      body: "The workflows that need judgement, better data, or a process fix before automation would help. We say so plainly.",
    },
  ],
  steps: [
    {
      title: "Book a slot",
      body: "Pick a time that suits you. We send a short form so the session starts with the right context.",
    },
    {
      title: "Work through it together",
      body: "Thirty minutes on a call with a senior engineer, walking the workflows and scoring them live.",
    },
    {
      title: "Get the write-up",
      body: "Within two working days you receive the map, the ranked shortlist, and estimates, whether or not you work with us.",
    },
  ],
  goodFit: [
    "Teams of five or more doing repetitive work in email, spreadsheets, or a CRM",
    "Operators who suspect automation would help but do not know where to start",
    "Founders who want a second opinion on a plan they already have",
  ],
  faqs: [
    {
      q: "Is it really free?",
      a: "Yes. The audit is how we start most conversations, and the write-up is yours whether or not you go on to work with us.",
    },
    {
      q: "Who runs the session?",
      a: "A senior engineer who has shipped the kind of automations we would be recommending, not a salesperson.",
    },
    {
      q: "What do you need from us beforehand?",
      a: "A short form about your team and tools, and one person on the call who knows how the work actually gets done.",
    },
  ],
} as const;
