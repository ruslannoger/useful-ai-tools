# Product strategy

**Status:** product thesis to validate; not a claim of market validation  
**Last reviewed:** 2027-01-01

## 1. Vision

Build a dependable AI work assistant that helps people turn everyday tasks and their existing information into useful, reviewable results—with less effort, less repetition, and fewer avoidable mistakes.

The long-term product should be useful across personal, educational, and professional contexts. It should not become a shallow "everything app" or a directory of prompts. The user starts with a task; the product guides the work to a deliverable.

**Product promise to test:** "Bring a task and the information you already have. Get help turning it into a clear result you can check, use, and improve."

## 2. What we know—and what we do not

General-purpose AI assistants are commonly used for activities such as writing and rewriting, understanding documents, summarizing information, research and comparison, planning, learning, data interpretation, and preparing communications.

These are sensible discovery areas, not verified demand rankings. We do not have access to other users' private conversations or a representative dataset of their requests. Do not claim that a particular task is "the most requested" without reliable evidence. Public anecdotes and intuition can generate hypotheses, but only real task observation and usage evidence should decide priorities.

## 3. Current product baseline

Useful AI Tools is currently a bilingual, static browser app. It creates structured prompts, offers 20 templates, stores history and a personal prompt library in browser storage, and supports JSON backup and restore. It does not call an AI model, understand uploaded files, execute workflows, synchronize data between devices, or provide accounts.

This is a useful low-friction foundation, but it is not yet an AI work assistant. The product must be honest about that distinction while it evolves.

## 4. Broad problem space

Explore recurring tasks across several life and work contexts. Do not assume every user needs every category.

### Understand information
- Summarize long documents, policies, articles, and meeting notes.
- Explain complex material in plain language.
- Extract key facts, dates, risks, obligations, and action items.
- Compare multiple documents and identify changes or contradictions.

### Create and communicate
- Draft and improve emails, applications, reports, proposals, presentations, and posts.
- Adapt a message for a specific audience, tone, and purpose.
- Turn rough notes into a structured, polished deliverable.
- Review writing for clarity, completeness, consistency, and unsupported claims.

### Research and decide
- Compare products, services, options, and approaches against explicit criteria.
- Organize research, distinguish evidence from assumptions, and identify gaps.
- Prepare decision briefs with trade-offs, risks, and next steps.
- Keep source traceability visible when external research is involved.

### Plan and organize
- Turn a goal into a realistic plan, milestones, and next actions.
- Prepare meeting agendas, follow-ups, project briefs, and status updates.
- Break complex tasks into manageable steps.
- Adapt a plan when constraints, priorities, or dates change.

### Work with data
- Explain tables and spreadsheets in plain language.
- Identify patterns, anomalies, and questions worth investigating.
- Prepare structured summaries and charts from user-provided data.
- Show calculations and assumptions so users can verify results.

### Learn and develop skills
- Explain a topic at the right level.
- Create practice questions, examples, and study plans.
- Give feedback against clear criteria.
- Help users understand mistakes rather than simply provide answers.

### Everyday administration
- Prepare checklists, schedules, travel plans, and household comparisons.
- Organize scattered information into a clear set of actions.
- Draft routine requests and correspondence.
- Help users prepare for appointments or conversations without replacing qualified professional advice.

## 5. Product principles

1. **Task-first, not prompt-first.** Users describe what they need; the product chooses or builds the right workflow.
2. **Deliverables, not chat volume.** The outcome should be a usable document, summary, plan, comparison, or action list.
3. **Quality built into the workflow.** Ask for missing information, label assumptions, check consistency, and show what needs human verification.
4. **Transparent evidence.** Distinguish user-provided facts, retrieved sources, model-generated suggestions, and uncertain claims.
5. **User control.** Let people review, edit, export, and delete their work. Do not silently send private content to services.
6. **Useful without lock-in.** Keep exports portable and avoid requiring an account before it creates real value.
7. **Accessible by default.** Plain language, bilingual support where maintained, keyboard access, mobile usability, and clear error recovery.
8. **Honest capability boundaries.** Never imply that the current prompt builder executes AI or verifies facts it has not checked.

## 6. Differentiation hypothesis

A generic prompt library is easy to copy and increasingly overlaps with features in AI assistants. A stronger product could combine:
- A simple task entry point that helps users select the right job.
- Guided inputs that collect only the context needed for that task.
- Purpose-built workflows with clear intermediate steps and final deliverables.
- Quality checks for completeness, consistency, assumptions, and source coverage.
- User-controlled context and reusable personal workflows.
- File and data handling with clear privacy boundaries.
- Export to formats people already use.

This advantage must be demonstrated by better completion, lower rework, faster time-to-value, and repeat usage—not asserted in marketing.

## 7. How to choose the first workflows

Do not pick the first workflow because it sounds impressive or because the maintainer personally likes it. Compare task candidates using:
- **Frequency:** how often people actually do it.
- **Pain:** time, frustration, rework, or consequences of poor quality.
- **Outcome clarity:** whether a user can recognize a useful result.
- **AI suitability:** whether AI can help while a human can review the output.
- **Repeatability:** whether inputs and steps recur.
- **Reachability:** whether we can recruit and reach people with the problem.
- **Feasibility and risk:** implementation cost, data sensitivity, and harm if the output is wrong.

Potential first workflows to compare:
1. Turn rough notes or source material into a polished document, then run a completeness and assumptions review.
2. Summarize one or more documents into key points, decisions, risks, and actions, with traceability to the source.
3. Compare several options using the user's own criteria and produce a transparent decision matrix.
4. Turn a goal and constraints into an actionable plan with milestones and next steps.
5. Explain a spreadsheet or dataset and identify patterns with reproducible calculations.

Start with one workflow that performs well across a meaningful group of users, then add adjacent workflows only when the first is reliable.

## 8. Validation plan

### Discovery

Interview a diverse set of people across personal, educational, and professional contexts. Ask about actual recent tasks, not hypothetical interest. Include people who use AI frequently and people who do not; the latter may reveal onboarding and trust barriers.

For each task, reconstruct the last real instance: trigger, inputs, current tools, steps, time, corrections, outcome, frequency, and consequences of failure. Ask what they have already tried and paid for.

### Prototype

Test a working prototype with real user material, redacted when necessary. Observe without coaching. Record completion, time-to-value, missing-input and clarification cycles, errors, unsupported assumptions, review effort, actual use of the result, and whether the user returns.

A generated response or copied prompt is not proof of task completion.

### Demand and payment

Only after a prototype reliably delivers value, test a concrete paid offer with a real price and an explicit commitment. Compliments, survey intent, and "I would pay" statements are weak evidence. Do not build billing or subscription infrastructure before users demonstrate repeat value and a credible willingness to pay.

## 9. Success measures

North-star candidate: **verified useful task completions per returning user**.

Supporting measures:
- Activation: user reaches a first usable deliverable.
- Time-to-value: time from task start to useful output.
- Completion rate: task attempts that reach an acceptable result.
- Quality: error rate, missing information, unsupported claims, and user rework.
- Repeat use: users returning to complete another task or repeat a workflow.
- Retention: returning active users, not page views alone.
- Trust: user understanding of sources, privacy, and model limitations.
- Commercial signal: paid-pilot conversion, renewal, and support burden.

Set numerical targets only after a baseline exists. Avoid collecting sensitive task content for analytics; use opt-in feedback and privacy-preserving aggregate events where possible.

## 10. Monetization hypothesis

Keep a genuinely useful core available without an account. Test paid value only after repeat use is demonstrated.

Potential free value: reliable everyday workflows, local history and personal library, basic export and restore, and clear privacy controls.

Potential paid value to validate: advanced workflows and higher-volume use; file and multi-document workflows with stronger review tools; reusable personal context and workflow versions; cross-device sync where users need it; later, collaboration and team controls if demand supports the added complexity.

Charge for saved time, dependable results, and meaningful capability—not for basic privacy, accessibility, or the ability to export one's own data.

## 11. Delivery sequence

1. Map common task categories and recruit a diverse discovery group.
2. Rank real user problems using observed frequency, pain, outcome clarity, and feasibility.
3. Prototype one task-to-deliverable workflow and test it with real inputs.
4. Add quality checks, export, and a repeatable workflow experience.
5. Measure successful completion and return usage.
6. Expand into adjacent workflows only when the first one works reliably.
7. Add AI-provider integrations, accounts, sync, or paid infrastructure only when user evidence and operating economics justify them.

## 12. Non-goals for now

- Claiming access to or statistical knowledge of private AI conversations.
- Building a generic interface with dozens of shallow tools.
- Adding accounts, subscriptions, analytics, or a costly backend before validation.
- Sending user documents or prompts to a provider without clear disclosure and consent.
- Presenting generated output as verified fact or professional advice.
- Expanding into high-stakes automated decisions without appropriate expertise, safeguards, and review.

## 13. Engineering principles

Keep the existing app reliable while introducing new capabilities incrementally. Define data flows, retention, and provider access before implementing file or AI integrations. Treat uploaded documents and model output as untrusted input. Make destructive actions reversible where practical. Provide source references and explain uncertainty for research tasks. Add realistic fixtures and automated regression tests for every workflow. Prefer one excellent, tested task flow over many superficial features.
