# Roadmap

This is an evidence-led roadmap, not a delivery-date promise. The product direction and validation gates are in [Product direction](docs/PRODUCT_DIRECTION.md). The broader principles and research method remain in [Product strategy](docs/PRODUCT_STRATEGY.md) and [User research guide](docs/CUSTOMER_DISCOVERY.md).

## Current product

Useful AI Tools is a static, bilingual prompt builder. It prepares prompt text in the browser and does not execute tasks with an AI model. The current task-first form is a simpler interface for that capability; it is not proof that the product has found a repeat-use problem.

## Working product hypothesis

Start by testing a simple everyday work helper for freelancers, self-employed specialists, and very small-business operators who handle customer messages and routine coordination themselves.

First job to test: **turn an incoming customer/client message into a clear, reviewable reply draft, with missing facts and assumptions called out.**

This audience and job are hypotheses, not validated findings. Meeting follow-up remains a secondary candidate, not the default product direction.

## Sequence

1. **Keep the current app stable.** Fix regressions and data portability issues; avoid adding more templates or UI options.
2. **Discover the real task.** Conduct 8–12 interviews with people in the proposed audience. Reconstruct recent real messages, current workarounds, frequency, time, and mistakes.
3. **Compare against existing tools.** Test whether the task-first concept is materially better than asking a general AI assistant directly.
4. **Prototype one complete task.** Focus on an incoming message to an editable reply draft; explicitly show missing details and assumptions.
5. **Make AI execution safe.** Choose one provider and server-side hosting only after deciding budget, consent, retention, rate limits, and privacy terms. Never expose a shared provider key in browser code.
6. **Test real outcomes.** Observe 5–8 target users and measure completion without coaching, time to usable draft, rework, actual use, errors, and repeat use within seven days.
7. **Expand only on evidence.** Add meeting follow-up, document understanding, personal administration, integrations, or paid features only when the first workflow is reliable and users return.

## Initial validation gate

For a small directional usability sample, aim for:
- At least 5 of 8 participants complete the task without coaching.
- At least 5 of 8 use or send the draft with only minor edits.
- At least 3 of 8 voluntarily repeat the workflow within seven days.
- No unresolved critical errors involving invented prices, dates, terms, promises, or commitments.

These are decision thresholds for prototype testing, not statistically representative market claims. If the gate is missed, revise the audience or task before adding features.

## Explicit non-goals for now

- More unrelated templates or a catalogue of shallow AI tools.
- A universal assistant for every personal, educational, and professional task.
- Accounts, subscriptions, team collaboration, social features, or engagement notifications.
- Voice, calendar, email, CRM, or task-manager integrations before the core workflow works.
- Multi-model orchestration or an agent platform.
- Analytics that collect users' pasted content.

## Decision principles

- Optimize for verified useful task completions per returning user, not prompt count or page views.
- Preserve the current product's honest capability statement until real AI execution is shipped.
- Make the provider, data flow, retention, consent, and human-review boundaries explicit.
- Keep successful outputs editable and exportable.
- Prefer one excellent repeatable workflow over many superficial features.
