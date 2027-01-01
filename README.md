# Useful AI Tools

Free, open-source tools that make everyday work with AI assistants easier.

## AI Prompt Builder

**Live demo:** https://ruslannoger.github.io/useful-ai-tools/

AI Prompt Builder helps you turn a task description into a structured prompt that you can use with ChatGPT or another AI assistant.

### Features

- English and Russian interface.
- Sixteen ready-made templates covering business, social media, learning, coding, CVs, email, interviews, research, presentations, meetings, marketing, product descriptions, customer support, translation, data analysis, and travel.
- Custom task, target audience, tone, output format, and extra requirements.
- Generate a structured prompt in the browser.
- Copy the prompt to use in your preferred AI assistant.
- Responsive layout for mobile and desktop.

### How to use

1. Open the [live demo](https://ruslannoger.github.io/useful-ai-tools/).
2. Choose English or Russian.
3. Select a ready-made template, or describe your own task.
4. Adjust the audience, tone, output format, and any extra requirements.
5. Select **Generate Prompt** (or the translated equivalent).
6. Copy the result and paste it into your preferred AI assistant.

### What this project does

The tool creates and formats prompt text in your browser. It does **not** call an AI model or generate the final answer itself. You use the copied prompt with an AI assistant of your choice.

The current implementation does not send form contents to a project backend or third-party API. The copy button uses the browser clipboard where supported.

### Technology

- HTML
- CSS
- Vanilla JavaScript
- GitHub Pages for hosting

### Run locally

Clone the repository and open `index.html` in a modern web browser. No build step or package installation is required.

```bash
git clone https://github.com/ruslannoger/useful-ai-tools.git
cd useful-ai-tools
```

### Contributing

Bug reports, suggestions, translations, and code improvements are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

### Security

Please read [SECURITY.md](SECURITY.md) before reporting a potentially sensitive security issue. Do not post passwords, access tokens, or private user data in public issues.

### License

This project is released under the MIT License. See [LICENSE](LICENSE).
