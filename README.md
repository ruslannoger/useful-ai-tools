# Useful AI Tools

Free, open-source tools that make everyday work with AI assistants easier.

## AI Request Builder

**Live demo:** https://ruslannoger.github.io/useful-ai-tools/

AI Request Builder turns a task description into a clear, structured request that you can paste into ChatGPT or another AI assistant.

### Features

- English and Russian interface.
- Twenty-one ready-made examples, including project plans, project budgets, product briefs, and product roadmaps, alongside templates for business, social media, learning, coding, CVs, email, interviews, research, presentations, meetings, marketing, customer support, translation, data analysis, and travel.
- Search examples by name and request content, with category filters and favorites-only view.
- Save custom examples based on your current task, audience, tone, format, and requirements.
- Prepare requests with guidance to state assumptions, distinguish facts from estimates, explain uncertainty, cite sources for research, and check calculations.
- Keep the 20 most recent prepared requests in browser history; restore or delete entries.
- Save up to 100 requests in a separate personal library; search saved requests, sort them by date or title, edit tags and personal notes, copy, restore, or remove entries.
- Export and restore favorites, custom templates, request history, and saved requests using a validated JSON backup. Imports enforce file-size and collection limits and protect existing data from invalid files.
- Favorites, custom templates, request history, saved requests, tags, and notes are stored locally in the current browser. They are not synchronized between devices.
- Responsive layout, keyboard support, and accessible status feedback.

### How to use

1. Open the [live demo](https://ruslannoger.github.io/useful-ai-tools/).
2. Choose English or Russian.
3. Describe your task in the main field.
4. Select **Prepare request**. Add optional audience, tone, format, or constraints only when they help.
5. Copy the request into your preferred AI assistant. You can later restore it from history or save it to your personal library.
6. Browse the optional template catalog when you want a structured starting point.

### What this project does

The tool prepares and formats request text in your browser. It does **not** call an AI model or generate the final answer itself. You paste the prepared request into an AI assistant of your choice.

The current implementation does not send request contents to a project backend or third-party API. Browser storage is local to the current browser profile; clearing site data or changing devices may remove or make the saved data unavailable. The copy button uses the browser clipboard where supported.

### Technology

- HTML, CSS, and vanilla JavaScript.
- GitHub Pages hosting.
- Playwright browser regression tests and GitHub Actions validation.

### Run locally

Clone the repository and open `index.html` in a modern browser. The site itself has no build step or runtime dependencies.

To run the browser regression tests from a clean checkout, install the exact dependency versions from the lockfile and then install Playwright Chromium:

```bash
npm ci
npx playwright install chromium
npm run test:e2e
```

`npm ci` keeps local and CI dependency versions reproducible. Use `npm install` only when intentionally changing dependencies, and commit the resulting `package-lock.json` update.

### Project status and roadmap

Useful AI Tools is an actively maintained, lightweight browser-based project. The current app prepares requests for external AI assistants; it does not execute them. The long-term direction is a task-first AI work assistant for personal, educational, and professional tasks. The first workflows will be chosen through user research and real-task testing, not assumed demand. See the [product direction](docs/PRODUCT_DIRECTION.md), [product strategy](docs/PRODUCT_STRATEGY.md), [user research guide](docs/CUSTOMER_DISCOVERY.md), and [roadmap](ROADMAP.md).

Planned areas of work:

- Explore recurring tasks across personal, educational, and professional contexts.
- Prioritize one high-value task using observed frequency, pain, outcome quality, and feasibility.
- Prototype a complete task-to-deliverable workflow and test it with real users.
- Improve quality and repeat use before investing in accounts, integrations, or subscriptions.
- Strengthen accessibility, mobile usability, browser compatibility, and contributor experience.

Ideas are not commitments or delivery dates. Please open an issue to discuss a proposal before starting a large change.

### Maintainer workflow

The project uses focused feature branches and pull requests. Changes to the site are checked by GitHub Actions, including HTML/JavaScript validation and Playwright browser regression tests. Maintainer responsibilities include reviewing contributions, triaging reproducible issues, keeping dependencies current, and publishing releases when changes are ready.

Codex and other coding assistants may be used to help investigate issues, implement changes, and prepare tests. Human review remains responsible for validating behavior, reviewing diffs, and deciding what gets merged.

### Contributing

Bug reports, suggestions, translations, and code improvements are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

### Security

Please read [SECURITY.md](SECURITY.md) before reporting a potentially sensitive security issue. Do not post passwords, access tokens, or private user data in public issues.

### License

This project is released under the MIT License. See [LICENSE](LICENSE).
