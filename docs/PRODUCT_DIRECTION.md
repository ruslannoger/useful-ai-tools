# Product direction: from prompt builder to completed tasks

**Status:** working hypothesis for validation, not a claim of proven demand.  
**Decision owner:** project maintainer.  
**Purpose:** stop feature accumulation and focus product work on a repeated user problem.

## The product we should try to build

Useful AI Tools should become a **simple everyday work helper that turns incoming information into a useful next step**.

Working promise:

> Paste a message or rough notes. Get a clear response or next action that you can review and use.

The user should not need to know what a prompt is, choose a model, or tune a long list of settings. The product should help finish a small task, not teach people how to ask another AI system to finish it.

This is a product hypothesis. It must be tested against real tasks and existing alternatives before major implementation.

## Start with one audience

**Initial audience hypothesis:** freelancers, self-employed specialists, and owners/operators of very small businesses who personally handle customer messages and routine coordination.

Why start here:
- They repeatedly deal with messages, requests, follow-ups, and loose notes.
- The intended result is concrete: a reply they can edit and send, or a next action they can take.
- The user and the person deciding whether a tool is useful are often the same person.
- We can test the workflow without first building enterprise integrations or team administration.

This group is not yet validated. Do not market the product as built specifically for it until interviews and task tests support the choice. Other groups can be considered later, but do not design the first version for everyone.

## The first job to test

**A message arrives; help me respond correctly and know what to do next.**

Example inputs:
- A customer asks about price, delivery, availability, or a change.
- A client sends an unclear request or a long email.
- Someone sends rough notes that need to become a short, clear update.

The first prototype should focus on one outcome: **a reply draft ready for human review**, with missing facts and assumptions clearly flagged. A short summary or next-action list can be included only when it helps this same job.

Meeting follow-up remains a candidate for a later workflow. It should not be the default entry point merely because it already exists in the code.

## The experience should feel this simple

1. **Paste the message.** One large input, plain-language guidance, and no prompt terminology.
2. **Tell us the outcome only when needed.** The default action is clear; optional context stays optional.
3. **Get a usable draft.** Show the answer in an editable area, call out missing information, and distinguish suggested wording from facts supplied by the user.
4. **Review and use it.** Copy or export the result. Never send a message or take an external action without explicit user approval.
5. **Come back naturally.** Recent work and a small set of reusable preferences should make repeat tasks faster. No streaks, nagging, or artificial engagement mechanics.

The home screen should have one obvious primary action. Templates are supporting examples, not the product's identity or the first thing a new user must browse.

## What makes this different from a generic AI chat

A generic chatbot can already draft text. That is not enough differentiation.

The product must demonstrate at least one measurable advantage for this repeated task:
- Less setup and fewer instructions from the user.
- A faster path from incoming message to a usable draft.
- Better handling of missing details and unsupported assumptions.
- A consistent output structure that reduces checking and rework.
- A simple way to repeat the workflow without rebuilding context each time.
- Clear privacy controls and no unnecessary account requirement.

If the prototype does not outperform asking a general AI assistant directly for this specific job, we should not build a larger product around it.

## Product boundaries

### Keep
- English and Russian as maintained interface languages.
- The current prompt builder as a lightweight fallback while it remains useful.
- Local history, editable saved items, and portable export where user tests show they help.
- A clear statement of what stays in the browser and what is sent to an AI provider.

### Do not build yet
- More generic templates or a large catalogue of unrelated tools.
- A broad "life operating system" for every personal and professional task.
- User accounts, subscriptions, collaboration, social features, or notifications.
- Voice, calendar, email, CRM, or task-manager integrations before the standalone workflow works.
- Multi-model routing or agent orchestration.
- Analytics that collect the text people paste into the product.

## Important technical reality

The current GitHub Pages app is a static prompt builder. It does not call an AI model and does not create the final reply or deliverable. This is honest and privacy-friendly, but it limits the value the product can promise.

A real AI-powered workflow will require a deliberate provider and hosting decision. **Never put a shared provider API key in browser JavaScript or local storage.** Before sending real user content to a model:
- Use a server-side or edge-function proxy with keys held as server secrets.
- Set strict request-size and rate limits and basic abuse protection.
- Do not persist prompt content or model output by default.
- Explain which provider receives the content, what is retained, and what the user controls.
- Ask for explicit consent before the first external processing.
- Keep generated content editable and require human review before sending or acting.

A bring-your-own-key flow may be useful for technical users, but it is probably too much friction for the initial everyday audience. Compare the operating cost and privacy implications before choosing a provider. Do not commit to a provider or incur usage charges without the maintainer's explicit setup and budget decision.

## Validation before building the full workflow

### Discovery

Interview 8–12 people who fit the initial audience hypothesis. Ask them to reconstruct recent real examples:
- Show the last customer or client message they had to answer (redacted if needed).
- What did they need to understand or decide?
- What did they write or do in response?
- How long did it take, and what did they check?
- What would have gone wrong if the response were inaccurate?
- How often does this task occur?
- What do they currently use, including direct use of ChatGPT or other assistants?

Do not lead with the product idea. Do not treat compliments or hypothetical willingness to use it as evidence.

### Prototype test

Test a working prototype with 5–8 people using real, redacted tasks. Compare it with their current approach, including asking a general AI assistant directly.

Record:
- Completion without help.
- Time to a usable draft.
- How much the user edits or rewrites.
- Whether they actually send or use the result.
- Missing facts, invented commitments, or other quality failures.
- Whether they voluntarily repeat the workflow within seven days.

A copied prompt is not a completed task.

### Initial decision gate

Use these as directional gates for a small usability sample, not as statistically representative market proof:
- At least 5 of 8 participants complete the task without coaching.
- At least 5 of 8 use or send the resulting draft with only minor edits.
- At least 3 of 8 return to repeat the workflow within seven days.
- No unresolved critical error involving invented prices, dates, terms, promises, or customer commitments.

If these conditions are not met, change the workflow or audience before adding features.

## What success means

The primary measure is **useful tasks completed per returning user**, not prompts generated, templates opened, or page views.

Track time to first useful result, task completion, user rework, repeat use, and error rates. Use privacy-preserving aggregate events only with clear disclosure and consent; never collect pasted message contents just to measure engagement.

Daily use is an outcome of solving a recurring problem, not a feature to manufacture.