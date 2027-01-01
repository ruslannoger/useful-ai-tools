# Roadmap

This is an evidence-led roadmap, not a delivery-date promise. The product thesis and research approach are in [Product strategy](docs/PRODUCT_STRATEGY.md) and [User research guide](docs/CUSTOMER_DISCOVERY.md).

## Current direction

Evolve the current prompt builder toward a task-first AI work assistant: people describe a task, provide relevant context, and receive a useful, reviewable deliverable.

The long-term vision is broad across personal, educational, and professional tasks. The first release should not attempt to solve everything. Choose its initial workflow from observed user problems.

## Near-term sequence

1. **Discover:** interview a diverse set of people about recent real tasks, friction, frequency, existing workarounds, and trust requirements.
2. **Prioritize:** compare task candidates by frequency, pain, outcome clarity, AI suitability, repeatability, reachability, feasibility, and risk.
3. **Prototype:** build one task-to-deliverable workflow with clear inputs, useful output, and a review step.
4. **Validate quality:** observe real task completion, error and rework rates, time-to-value, and whether the output is actually used.
5. **Improve reuse:** make successful workflows easy to repeat, adapt, save, and export.
6. **Expand carefully:** add adjacent workflows only when the first one is reliable and users return.

## Potential workflow areas to investigate

- Document understanding, extraction, and comparison.
- Writing and communication.
- Research and decision support.
- Planning and organization.
- Spreadsheet and data interpretation.
- Learning and skill development.
- Everyday administration.

These are discovery areas, not confirmed demand rankings or shipped features.

## Longer-term possibilities (evidence required)

- AI-provider integrations with clear consent and transparent data handling.
- Safe file and multi-document workflows with source traceability.
- Personal context and reusable workflow versions.
- Accounts and cross-device sync if users need them.
- Paid advanced workflows and higher-volume use after willingness to pay is demonstrated.
- Collaboration and team features if team demand justifies the complexity.

## Explicit non-goals for now

- Claiming to know the contents or frequency of other users' private AI conversations.
- Building dozens of shallow tools to increase feature count.
- Adding accounts, billing, subscriptions, tracking, or a costly backend before validation.
- Sending private prompts or files to third parties without clear disclosure and user choice.
- Presenting plans or generated suggestions as verified functionality or fact.

## Decision principles

- Optimize for useful completed tasks, not prompt count or page views.
- Use real behavior, observed task tests, and repeat usage as evidence.
- Set numerical targets after collecting a baseline.
- Make quality, uncertainty, sources, privacy, and human review visible.
- Keep the free core useful, accessible, and portable.
- Preserve the current product's honest description: it prepares prompts but does not execute them with an AI model.
- Ship focused changes with automated tests and clear documentation.
