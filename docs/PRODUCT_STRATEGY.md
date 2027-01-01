# Product strategy

**Status:** working hypothesis, not validated market positioning  
**Last reviewed:** 2027-01-01

## Executive direction

Evolve Useful AI Tools from a generic prompt builder into a lightweight, privacy-conscious workspace that helps independent professionals and very small businesses complete repeatable work with AI.

The product should sell a dependable outcome and a reusable workflow—not a larger collection of prompt text.

This is a hypothesis to test, not a claim that the market has already validated this audience or positioning.

## What exists today

The current product is a static, bilingual browser application. It creates structured prompts, offers 20 templates, stores history and a personal prompt library in browser storage, and supports JSON backup and restore. It does not call an AI model, execute a workflow, sync data between devices, or provide accounts.

That makes it useful as a free, low-friction starting point, but limits its differentiation and the value it can currently charge for.

## Initial customer hypothesis

Start by testing **freelancers, solo operators, and owners of very small businesses** who use general-purpose AI assistants but repeat the same business tasks.

Likely recurring jobs include:
- Turning rough notes into a client-ready proposal or project brief.
- Preparing a marketing campaign from a product or service description.
- Drafting customer responses that preserve a consistent tone.
- Turning meeting notes or customer feedback into decisions and next actions.
- Creating repeatable project plans, budgets, and status updates.

Why this segment first:
- The existing templates already cover several adjacent business tasks.
- Repeated work creates a plausible reason to save, reuse, and improve workflows.
- A solo operator can evaluate value without team procurement or complex onboarding.

Do not expand the target audience until interviews and usage evidence show which job is most frequent and valuable.

## Product promise to test

"Turn a recurring business task into a reliable, reusable AI-assisted workflow—without starting from a blank chat every time."

A successful workflow should make clear:
1. What information the user needs to provide.
2. What the AI assistant should produce at each step.
3. How the user checks the result.
4. What can be reused next time.

## Differentiation

A prompt library is easy to copy and increasingly overlaps with features built into AI assistants. A durable advantage is more likely to come from:
- Outcome-oriented, multi-step playbooks rather than isolated prompts.
- Good input guidance and examples that help non-experts get a useful result.
- Quality checks, assumptions, and review steps built into each workflow.
- Reuse of a user's own proven workflows and business context.
- Portability and transparent privacy controls.

The first version can remain model-agnostic: users run each step in the AI assistant they already use. Direct model integrations should follow only when users demonstrate that copy/paste is a meaningful obstacle and the economics and privacy model are clear.

## First product wedge

Build and test one complete workflow before expanding the catalog. Candidate workflow: **client proposal from discovery notes**.

A useful first workflow would:
1. Collect the client, problem, desired outcome, scope, constraints, and source notes.
2. Produce a structured proposal draft.
3. Ask the AI to identify missing information and unsupported assumptions.
4. Produce a concise scope, deliverables, exclusions, timeline assumptions, and open questions.
5. Save the workflow and its inputs as a reusable starting point.

This is a candidate, not a final choice. Compare it with marketing campaign planning and customer-feedback synthesis in user interviews before investing in a large workflow catalog.

## Validation plan

### Discovery

Conduct 8–12 short interviews with people in the proposed segment. Ask about their last real instance of the task, current tools, steps, time spent, failure/rework, frequency, and what they have already paid for. Avoid asking only whether they "like the idea".

### Prototype test

Give 5–8 target users a clickable or working prototype of one workflow. Observe whether they can complete a real task without coaching. Capture:
- Completion rate.
- Time to first useful output.
- Number of clarification or correction cycles.
- Whether the result is actually used or sent.
- Whether the user returns to reuse the workflow.

### Demand and willingness to pay

After users have completed the workflow and seen its value, test a concrete paid offer with a real price and an explicit commitment (for example, a paid pilot or preorder where legally and operationally appropriate). A survey response or "I would pay" is not sufficient evidence.

Do not build subscriptions, accounts, billing, or a costly model backend before this evidence exists.

## Success measures

Instrument only what is needed and disclose it clearly. Until privacy-safe product analytics exist, use opt-in interviews and manually collected feedback.

North-star candidate: **successful repeat workflows per active user per week**.

Supporting measures:
- Activation: user completes a first workflow and copies or uses its output.
- Time-to-value: time from opening the product to first useful output.
- Workflow completion: starts that reach a usable final result.
- Repeat use: users who complete the same or another workflow again within 7 and 28 days.
- Quality: user-rated usefulness and percentage of outputs requiring substantial rework.
- Retention: returning active users, not page views alone.
- Commercial signal: paid-pilot conversion, renewal, and support burden.

Set numerical targets only after a baseline exists; do not manufacture benchmarks.

## Monetization hypothesis

Keep the core useful without an account. Test a paid individual plan only after repeat usage and willingness to pay are demonstrated.

Potential free value:
- A small set of high-quality workflows.
- Local history and a limited personal library.
- Export and restore.

Potential paid value to validate:
- More advanced, outcome-tested workflow packs.
- Reusable business context and workflow variables.
- Workflow versions, saved outputs, and richer organization.
- Cross-device sync and backup only if users ask for it.
- Later, team sharing and approvals if teams—not just individuals—show demand.

Charge for saved time, consistency, and reliable repeatability. Do not put basic data portability, privacy controls, or essential accessibility behind a paywall.

## Delivery sequence

1. **Understand:** interviews, task ranking, competitor walkthroughs, and a single target job.
2. **Prove the workflow:** prototype one end-to-end playbook and test it with real inputs.
3. **Improve reuse:** make the workflow easy to save, repeat, and adapt; preserve the local-first model initially.
4. **Measure retention:** learn whether users return and which workflow creates the habit.
5. **Test payment:** offer a small paid pilot before building subscription infrastructure.
6. **Scale carefully:** add provider integrations, accounts, sync, or team features only when evidence and unit economics justify them.

## Non-goals for now

- Adding dozens of generic templates to increase the count.
- Building a marketplace before there is a trusted supply and demand side.
- Adding accounts, tracking, subscriptions, or a backend just because SaaS products usually have them.
- Claiming AI-generated results when the app only prepares prompts.
- Supporting every profession and use case in the first release.

## Product and engineering principles

- Be explicit that the current app prepares prompts and does not run an AI model.
- Keep the free core lightweight and usable without an account.
- Do not transmit prompt content or personal business context without informed user choice.
- If analytics are introduced, collect the minimum necessary and explain it before collection.
- Validate imports, stored data, and user-provided content; keep destructive actions reversible where practical.
- Every workflow must have realistic examples, clear inputs, a review step, and automated regression coverage.
- Prefer one well-tested workflow that users complete over many shallow templates.
