# Product direction: from prompt builder to completed work

**Status:** working hypothesis for validation, not a claim of proven demand.  
**Purpose:** stop feature accumulation and focus product work on a repeated, measurable user problem.

## The product we should try to build

Useful AI Tools should become a **simple, mobile-friendly helper that turns an incoming customer message into a safe reply and a next step that will not be forgotten**.

Working promise:

> Paste a customer message. Get a reply grounded in your business facts, see what is missing, and keep the next action in sight.

The user should not need to understand prompts, models, or CRM software. The product should help complete a small but recurring piece of work, not teach people how to ask another AI system to do it.

This is a product hypothesis. It must be tested against real tasks and existing alternatives before major implementation.

## Initial audience hypothesis

Start by investigating **solo service operators and independent specialists who personally handle customer enquiries and follow-ups**, often from a phone and across more than one channel (for example WhatsApp, Instagram, and email).

Possible participants include independent tradespeople, cleaners, photographers, coaches, repair specialists, and other owner-operated services. These are recruitment examples, not a chosen vertical or a market-size claim.

Why investigate this group:
- Customer enquiries, quotes, availability, changes, and follow-ups can recur.
- The owner often knows the facts needed for an answer but has to find or retype them.
- Important next steps can remain buried in message threads.
- A draft plus a reliable next-action record is a concrete result that can be observed.

The audience is not validated. Interview people who fit the hypothesis and compare their actual tasks. Do not market the app as a specialist tool for this group until the evidence supports it.

## The first job to test

**A customer sends a message; help me answer accurately and remember what must happen next.**

A useful output should contain only what is needed for that message:

1. **What the customer is asking for.** A concise intent summary, not a long generic analysis.
2. **A reply draft.** Written in the owner's preferred voice and based on facts the owner supplied or explicitly approved.
3. **What is missing or uncertain.** For example price, availability, location, scope, or policy details. Never invent them.
4. **The next action.** For example ask for measurements, confirm an appointment, prepare a quote, or follow up. A date is included only when stated by the user or explicitly selected by them.
5. **A lightweight status.** Open, waiting, or done, so an important conversation does not disappear in a long chat history.

The reply must be editable. The user approves and sends it themselves. No automatic sending, commitments, bookings, price quotes, or external actions in the first version.

## The candidate experience

1. **Paste a message from any channel.** No mailbox or social-account connection required for the first prototype.
2. **Reuse a small business profile.** Services, prices, hours, service area, policies, and preferred tone are entered or approved once. Keep the setup short; ask only for facts needed for the task.
3. **Review the result.** Show the reply draft, the facts it relied on, and missing details that need a human answer.
4. **Save the next step.** Add a small follow-up card with a status and a due date only when the user confirms one.
5. **Return to open work.** A compact mobile-first list makes pending replies and follow-ups easy to find.

Do not turn this into a full CRM. The first experiment is a lightweight sidecar to the channels people already use.

## Competitive reality

A generic AI reply generator is not differentiated enough:

- ChatGPT already drafts and revises text, works with files, and supports multi-step tasks. See the [ChatGPT capabilities overview](https://help.openai.com/en/articles/9260256-chatgpt-capabilities-overview).
- Copilot is integrated into Outlook and can work with inbox context, draft email updates, and take actions inside Outlook. See [Copilot in Outlook](https://support.microsoft.com/en-us/outlook/copilot-outlook/chat-with-copilot-in-outlook).
- Specialist tools already advertise business-knowledge-based replies, human approval, and inbox or CRM connections. Examples include [InsertChat](https://insertchat.com/product/email), [Empacer](https://www.empacer.com/ai-assistant/), and [CustomerMates for freelancers](https://customermates.com/en/for/freelancers).

These pages describe vendor claims and feature positioning; they do not prove product quality or customer demand. They do show that "paste a message, get a reply" is already a crowded proposition.

Public discussions also contain anecdotal reports of missed follow-ups and customer work scattered across WhatsApp threads. For example, see [this small-business discussion](https://www.reddit.com/r/smallbusinessowner/comments/1tjbmmr/anyone_else_managing_their_entire_business/). A single post or Reddit thread is a problem signal, not representative evidence.

### Differentiation hypothesis to test

The possible wedge is not the generated wording by itself. It is the combination of:
- no mailbox or social-account connection required to get started;
- one short, user-controlled business facts profile;
- support for messages pasted from whichever channel the user already uses;
- visible missing facts and explicit "do not guess" boundaries;
- one approved reply plus a next-action card;
- a very small mobile-first follow-up queue rather than a full CRM.

This is still only a hypothesis. Compare it with the user's current method, saved replies, direct ChatGPT use, and any inbox/CRM tool they already have. If the lightweight workflow does not provide a measurable advantage, do not build more around it.

## What makes the product meaningfully better

The prototype must demonstrate measurable advantage on the same real task:
- Less setup than writing a long prompt or configuring a CRM.
- Faster time from incoming message to a usable reply.
- Fewer unsupported prices, dates, terms, promises, or availability claims.
- Less rework because the business facts and preferred tone are reused.
- Fewer lost follow-ups because the next action is recorded in one simple place.
- Clear user control, editable output, and no surprise sending.

If it does not outperform asking a general AI assistant directly plus using existing saved replies, there is no reason to build a larger product around it.

## Product boundaries

### Keep
- English and Russian as maintained interface languages.
- The current prompt builder as a lightweight fallback while it remains useful.
- Local storage and portable export where user tests show they help.
- A clear statement of what stays in the browser and what is sent to an AI provider.
- Human review and explicit user approval for every outgoing message and follow-up action.

### Do not build yet
- More generic templates or a large catalogue of unrelated tools.
- Automatic sending, inbox monitoring, WhatsApp/Instagram/Outlook integrations, or broad CRM features.
- Accounts, subscriptions, collaboration, social features, or notifications.
- Voice, autonomous agents, or multi-model orchestration.
- Analytics that collect pasted message contents.

## Important technical reality

The current GitHub Pages app is a static prompt builder. It does not call an AI model and does not create the final reply or follow-up record. It is not yet the product described above.

A real AI-powered workflow will require a deliberate provider and hosting decision. **Never put a shared provider API key in browser JavaScript or local storage.** Before sending real user content to a model:
- Use a server-side or edge-function proxy with keys held as server secrets.
- Set strict request-size and rate limits and basic abuse protection.
- Do not persist message content or model output by default.
- Explain which provider receives the content, what is retained, and what the user controls.
- Ask for explicit consent before the first external processing.
- Keep generated content editable and require human approval before sending or acting.

A bring-your-own-key flow may suit technical users but is probably too much friction for the proposed audience. Compare provider costs and privacy implications before choosing a service. Do not incur usage charges or deploy a paid service without the maintainer's explicit setup and budget decision.

## Validation before building the full workflow

### Discovery

Interview 8–12 people who fit the audience hypothesis. Ask them to reconstruct recent real examples, without starting by pitching the product:

- Show the last real customer message that needed a reply (redacted if necessary).
- Which channel did it arrive through, and where were related details stored?
- What facts did they need to check before answering?
- What did they actually reply, and how much did they rewrite?
- What was the next action? Where was it recorded?
- Have they ever lost a follow-up or forgotten a commitment? What happened?
- How often do similar enquiries arrive each week?
- What do they currently use: saved replies, notes, a spreadsheet, CRM, ChatGPT, or another tool?
- Are they usually working from a phone or desktop?
- What information would they refuse to put into an external AI service?

Do not lead with the product idea. Do not treat compliments or hypothetical willingness to use it as evidence.

### Prototype test

Test a working prototype with 5–8 people using real, redacted tasks. Compare it with their current approach and direct use of a general AI assistant.

Record:
- Completion without help.
- Time to a usable reply.
- How much the user edits or rewrites.
- Whether the missing facts and assumptions are correctly flagged.
- Whether the next action and date (if any) are correct.
- Whether the user actually sends the reply or completes the next step.
- Whether they return to repeat the workflow within seven days.

A copied prompt or a generated draft that the user never uses is not a completed task.

### Initial decision gate

Use these as directional gates for a small usability sample, not as statistically representative market proof:
- At least 5 of 8 participants complete the reply task without coaching.
- At least 5 of 8 use the draft with only minor edits.
- At least 5 of 8 say the next-action record fits their real follow-up process and use it in the test.
- At least 3 of 8 voluntarily return and repeat the workflow within seven days.
- No unresolved critical error involving invented prices, dates, terms, promises, or availability.

If these conditions are not met, change the audience or task before adding features.

## What success means

The primary measure is **useful customer tasks completed per returning user**, not prompts generated, templates opened, or page views.

Track time to first useful reply, reply completion, follow-up completion, user rework, repeat use, and critical error rates. Use privacy-preserving aggregate events only with clear disclosure and consent; never collect pasted message contents just to measure engagement.

Daily use is an outcome of solving a recurring problem, not a feature to manufacture.
