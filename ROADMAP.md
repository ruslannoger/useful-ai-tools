# Roadmap

This is an evidence-led roadmap, not a delivery-date promise. The working hypothesis and validation gates are in [Product direction](docs/PRODUCT_DIRECTION.md). The broader principles and research method remain in [Product strategy](docs/PRODUCT_STRATEGY.md) and [User research guide](docs/CUSTOMER_DISCOVERY.md).

## Current product

Useful AI Tools is a static, bilingual prompt builder. It prepares prompt text in the browser and does not execute tasks with an AI model. The current task-first form is a simpler interface for that capability; it is not proof that the product has found a repeat-use problem.

## Working product hypothesis

Investigate a lightweight, mobile-first helper for solo service operators and independent specialists who personally manage customer enquiries and follow-ups across channels.

First job to test: **turn an incoming customer message into an accurate, editable reply and a next action that is not forgotten.**

The candidate workflow would use a short user-controlled business facts profile, show missing information rather than guess, and save a simple follow-up card. It would not connect inboxes or send messages automatically in the first version.

This audience and job are hypotheses, not validated findings. The differentiator must be tested against direct ChatGPT use, saved replies, and existing inbox/CRM tools. Meeting follow-up remains another candidate, not the default product direction.

## Sequence

1. **Keep the current app stable.** Fix regressions and data portability issues; avoid adding more templates or UI options.
2. **Discover the real work.** Conduct 8–12 interviews with solo service operators and independent specialists. Reconstruct actual customer messages, facts checked before replying, channels, next steps, missed follow-ups, current tools, and privacy needs.
3. **Compare alternatives.** Observe participants using their current method, direct ChatGPT, saved replies, and any inbox/CRM tool they already have. Do not assume a new app is better.
4. **Prototype one complete loop.** Paste a real message, apply a short business facts profile, produce a reviewed reply with missing facts called out, and record a next action.
5. **Make AI execution safe.** Choose one provider and server-side hosting only after deciding budget, consent, retention, rate limits, and privacy terms. Never expose a shared provider key in browser code.
6. **Test actual use.** Observe 5–8 target users and measure time to usable reply, edits, missing-fact accuracy, next-action capture, real use, errors, and repeat use within seven days.
7. **Expand only on evidence.** Add inbox integrations, meeting follow-up, document understanding, personal administration, or paid features only when the first workflow is reliable and users return.

## Initial validation gate

For a small directional usability sample, aim for:
- At least 5 of 8 participants complete a reply task without coaching.
- At least 5 of 8 use the reply with only minor edits.
- At least 5 of 8 use the next-action record in the test.
- At least 3 of 8 voluntarily repeat the workflow within seven days.
- No unresolved critical errors involving invented prices, dates, terms, promises, or availability.

These are decision thresholds for prototype testing, not statistically representative market claims. If the gate is missed, revise the audience or task before adding features.

## Explicit non-goals for now

- More unrelated templates or a catalogue of shallow AI tools.
- A universal assistant for every personal, educational, and professional task.
- Accounts, subscriptions, team collaboration, social features, or engagement notifications.
- Automatic inbox monitoring, sending, booking, or CRM integrations before the standalone workflow works.
- Multi-model orchestration or an agent platform.
- Analytics that collect users' pasted content.

## Decision principles

- Optimize for verified useful tasks completed per returning user, not prompt count or page views.
- Preserve the current product's honest capability statement until real AI execution is shipped.
- Make the provider, data flow, retention, consent, and human-review boundaries explicit.
- Keep successful outputs editable and exportable.
- Prefer one excellent repeatable workflow over many superficial features.
