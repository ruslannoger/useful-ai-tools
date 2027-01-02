# Customer discovery: message-to-action workflow

**Purpose:** test whether solo service operators and independent specialists have a frequent, costly problem with customer enquiries and follow-ups that a lightweight assistant can solve better than their current tools.  
**Status:** research plan for an unvalidated product hypothesis; not evidence of demand.

The product hypothesis and decision criteria are in [Product direction](PRODUCT_DIRECTION.md). This guide turns that hypothesis into interviews and prototype tests. It deliberately does not assume the hypothesis is correct.

## The hypothesis to test

The first audience to investigate is **solo service operators and independent specialists who personally handle customer enquiries and follow-ups**, often from a phone and across more than one channel.

Examples for recruitment include independent tradespeople, cleaners, photographers, coaches, repair specialists, and other owner-operated services. These are recruitment examples, not a selected vertical or proof of market demand.

The candidate job is:

> A customer sends a message; help me answer accurately and remember what must happen next.

The proposed workflow is a lightweight sidecar to existing channels:
1. Paste a message from any channel.
2. Reuse a short, owner-controlled business facts profile.
3. Produce an editable reply grounded in approved facts; identify missing information instead of guessing.
4. Save a next action and a lightweight status.
5. Keep open follow-ups visible without requiring a full CRM or mailbox connection.

The main differentiator to test is the whole loop, not generated wording by itself. Compare it with the participant's current method, saved replies, direct use of ChatGPT or another general assistant, and any inbox/CRM tool already in use.

## Research principles

- Treat audience, task frequency, pain, and willingness to return as hypotheses until observed.
- Start with recent real behavior, not a product pitch or a list of imagined use cases.
- Ask participants to reconstruct the last actual customer enquiry and follow-up. Do not rely on general opinions such as "I get lots of messages".
- Separate direct observations and participant quotes from researcher interpretation.
- Recruit outside the founder's immediate social circle. Record recruitment source and any relationship that could bias answers.
- Do not ask participants to share full customer conversations, names, phone numbers, addresses, prices, or private documents unless genuinely necessary and explicitly agreed. Prefer redacted excerpts or paraphrases.
- Do not send customer content to an AI provider during discovery. A prototype with no AI execution can test the workflow layout and next-action model, but cannot prove answer quality.
- Do not interpret compliments, hypothetical usage, or hypothetical willingness to pay as evidence of demand.

## Who to recruit for the first wave

Aim for **8–12 interviews** with people who:
- run a solo service business or work independently;
- personally handle customer enquiries and follow-ups;
- have answered customer messages in the last seven days;
- can describe the tools and steps they use to check facts and remember next actions.

Recruit a mix of service contexts (for example trades/repairs, home services, creative services, and coaching/consulting) rather than eight people from one friendship group or one occupation. Include both phone-first and desktop-first participants. Record the participant's actual channel mix; do not assume everyone uses WhatsApp, Instagram, or email.

Do not mix students, corporate employees, and general household users into this first sample. They may become later audiences, but mixing them now would blur the specific workflow being tested. If the solo-operator hypothesis performs poorly, reopen discovery across other groups rather than defending the initial choice.

## Interview script (20–30 minutes)

### 1. Context (3–4 minutes)

- Tell me what service you provide and how customers usually contact you.
- Which channels do you actually use for customer enquiries?
- Roughly how many enquiries did you handle last week?
- Which parts of replying and following up do you personally do?

Ask for approximate ranges if exact counts are difficult. Do not present an estimate as a market statistic.

### 2. Reconstruct the last real enquiry (8–10 minutes)

- Think of the last customer message that required more than a one-line answer. What was the customer asking?
- What did you need to check before you could reply?
- Where did you find those facts: memory, price list, notes, calendar, previous conversation, website, or somewhere else?
- Walk me through exactly what you did from opening the message to sending the reply.
- What did you actually send? A redacted summary is enough.
- How long did it take? What caused the delay?
- How much did you rewrite or verify?
- What could have gone wrong if the answer had been inaccurate?

Do not suggest missing facts such as price, availability, scope, or policy unless the participant brings them up. Note which information was actually required.

### 3. Reconstruct the next action (5–6 minutes)

- After the reply, what had to happen next?
- Was anyone expected to send information, prepare a quote, confirm a time, or follow up?
- Where did you record that action?
- How do you know whether it is still open, waiting, or done?
- Tell me about the most recent time a follow-up was delayed, forgotten, or lost in a message thread.
- What was the practical consequence?
- How often does this happen?

Distinguish a real missed action from a hypothetical concern. Ask when it happened, how they noticed, and what they did next.

### 4. Existing alternatives and constraints (4–5 minutes)

- What do you use today: saved replies, pinned chats, notes, reminders, spreadsheets, CRM, ChatGPT, or another assistant?
- Which part of that process works well?
- What still takes time or gets missed?
- Have you tried to change the process? What happened?
- Have you paid for a tool or spent meaningful setup time to solve this?
- Which information would you never put into an external AI service?
- Do you work mainly on a phone or desktop?

Do not assume that a new standalone app is better than a saved reply, a reminder, or an existing CRM.

### 5. Concept reaction (only after the real-task discussion)

Describe the candidate concept neutrally:

"A small assistant where you paste an enquiry, reuse facts you approve about your business, review a reply draft with missing details called out, and save the next action. It does not connect to your inbox or send anything automatically."

Ask:
- Which part, if any, would have helped with the enquiry you just described?
- Which part would not fit how you work?
- Would the next-action card replace an existing tool or just add another place to check?
- What would need to be true for you to trust the suggested reply?
- What information would you expect to enter once and reuse?
- What would make you stop using it?

Avoid "Would you use this?" and "Would you pay for this?" as primary evidence.

## Interview note template

- Participant code (no customer names or identifiers):
- Service / work context:
- Recruitment source and relationship:
- Date:
- Main channels:
- Approximate enquiries in last seven days:
- Last real enquiry (redacted summary):
- Facts checked before replying:
- Current tools and steps:
- Time to reply:
- Edits and verification:
- Actual next action:
- Where next action was recorded:
- Example of a delayed or missed follow-up:
- Consequence:
- Existing workaround / spend:
- Phone or desktop use:
- Privacy / trust constraints:
- Strongest direct quote:
- What was directly observed:
- Researcher interpretation:
- Biggest unanswered question:

Keep the original notes separate from interpretation. Do not store identifiable customer data in the research repository.

## Prototype usability test (5–8 participants)

Use a working prototype and one real, redacted task per participant. Compare at least two approaches:
1. The participant's current method.
2. The prototype workflow (and, where appropriate, their normal direct use of a general AI assistant).

Ask participants to think aloud. Do not coach unless they are blocked; record where help was needed.

A prototype can test input flow, business-facts setup, missing-fact display, editable draft, and next-action capture without connecting a provider. It cannot validate whether generated replies are accurate. Do not present deterministic mock output as real AI performance.

Record:
- Completion without help.
- Time to first usable reply and total task time.
- How much the participant edits or rewrites.
- Whether all facts in the reply are traceable to approved business information or the incoming message.
- Missing facts correctly identified versus missing facts overlooked.
- Any invented prices, availability, terms, dates, guarantees, or commitments.
- Whether the next action is captured correctly and whether status is understandable.
- Whether the participant actually uses the reply or completes the next step.
- Whether the result saves time or effort compared with the current method.
- Whether the participant voluntarily repeats the workflow within seven days.

A copied prompt, opened screen, or generated draft that the participant never uses is not a completed task.

## Candidate scoring

Score each task from 1 to 5 after several interviews. Scores are a comparison aid, not statistical proof.

| Dimension | Evidence to look for |
|---|---|
| Frequency | Similar enquiries and follow-ups recur in independent participants' recent work. |
| Pain | Specific delay, rework, missed follow-up, or business consequence. |
| Outcome clarity | Participants can define a good reply and a correct next action. |
| AI suitability | AI can help, facts can be supplied, and a human can verify the draft. |
| Repeatability | The same input pattern or business facts recur. |
| Reachability | There is a practical way to recruit and reach more people with this problem. |
| Existing alternatives | The prototype can outperform current tools or direct AI use, not merely duplicate them. |
| Feasibility and risk | The workflow can be built responsibly at a reasonable operating cost. |
| Existing spend | Participants already spend money or meaningful effort on a workaround. |

Compare patterns across independent participants. One enthusiastic participant or one unusually expensive failure is not enough to validate a market.

## Initial decision gate

Use these as directional criteria for a small prototype sample, not as statistically representative market claims:
- At least 5 of 8 participants complete the reply task without coaching.
- At least 5 of 8 use the draft with only minor edits.
- At least 5 of 8 correctly capture and use the next-action record in the test.
- At least 3 of 8 voluntarily return and repeat the workflow within seven days.
- No unresolved critical error involving invented prices, dates, terms, promises, or availability.

If these conditions are not met, change the audience or task before adding features. If the prototype cannot generate a real answer because no provider is connected, evaluate only the input flow and next-action behavior; do not claim the full gate has been passed.

## Willingness-to-pay test

Only after a participant has completed a real task with a reliable prototype:
1. Describe the specific paid benefit and its limits.
2. Offer a concrete price and billing period.
3. Ask for a real next step, such as a paid pilot or explicit signup.
4. Record actual commitment, objections, and alternatives.

Do not infer willingness to pay from compliments or hypothetical survey answers. Do not charge until the product can deliver the promised value and privacy, cancellation, support, and terms are clear.
