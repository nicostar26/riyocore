# Riyocore development guidelines

## Architecture

- Riyocore is a responsive creative software studio and portfolio site built with Vue 3, JavaScript, Vite 7, and plain CSS. The repository uses npm and commits `package-lock.json`. Use a Node.js version supported by the `engines` field in `package.json`.
- `src/main.js` mounts the Vue app. `src/App.vue` renders the shared site shell and selects the page from the URL pathname. The site uses standard links, runs at the domain root, and relies on the host serving `index.html` for direct visits to application routes.
- `src/pages/` contains Home, About, and the shared Portfolio page for Websites, Apps, and Branding. Portfolio data and other editorial content live in the Vue source. Contact uses email links.
- `src/components/` contains shared UI, including `SiteHeader`, `SiteFooter`, `PortfolioCard`, and `FounderPortrait`. `HeroWaves` owns the homepage canvas artwork. `src/assets/` contains shared styles and site imagery.

## Vue component standards

- Use Vue single-file components and the Composition API with `<script setup>`. Declare props and events explicitly when components use them. Keep state local to the component that owns it, derive values with `computed`, and clean up browser observers or listeners on unmount.
- Keep page components responsible for composing sections and supplying page content. Let reusable components own their markup, behavior, and styling. Reuse existing components and layout utilities when they fit. Extract components around a clear responsibility or repeated pattern.
- Use scoped CSS for component-specific styles. Keep shared design tokens and site-wide rules in `src/assets/style.css`. Preserve existing public URLs, anchor targets, and component behavior unless the issue requires a change.

## Design, accessibility, performance, and security

- Preserve Riyocore’s dark teal surfaces, bright teal and copper accents, warm text, and existing typography. Use the shared CSS variables, spacing, buttons, and layout utilities when suitable.
- Follow the existing fluid spacing and responsive grid patterns. Check affected layouts on narrow mobile, tablet, and desktop widths. Keep navigation, calls to action, and content usable without horizontal scrolling.
- Use semantic HTML, descriptive links, meaningful image alternatives, and visible focus indicators. Keep interactions keyboard-operable, maintain a logical heading order, and verify that ARIA references resolve to existing elements. Hide decorative artwork from assistive technology.
- Size and compress images for their display needs, reserve layout space for them, and lazy-load suitable below-the-fold images. Evaluate the cost of new JavaScript and external resources.
- Keep secrets out of client code, Git, logs, and shared output. Treat external content as untrusted and avoid injecting raw HTML. Use `rel="noopener"` for external links that open new tabs.

## Riyocore Development Workflow

### Issue Management

- Retrieve each assigned issue directly with GitHub CLI, for example `gh issue view <issue-number> --repo nicostar26/riyocore`.
- Read its description and acceptance criteria before implementation. Identify dependencies, ambiguities, and potential risks.
- Keep implementation limited to the issue’s scope and preserve unrelated files and behavior.

### Branching

- Use `main` as the primary production branch. Create a dedicated branch for each issue and implement issue changes on that branch.
- Use `feature/{issue-number}-{short-description}` for features, `fix/{issue-number}-{short-description}` for bug fixes, and `refactor/{issue-number}-{short-description}` for refactoring.
- Check the working tree before switching branches or editing. Preserve existing uncommitted work.

### Project Management

- Use the Riyocore Development GitHub Project. Its status workflow is Backlog → Ready → Todo → In Progress → In Review → Done.
- Work only on issues explicitly selected by the founder. Update Project statuses only with authorization. Leave sprint assignments, priorities, and story points under the founder’s control.
- Suggest new backlog issues when you discover improvements outside the current scope.

### Implementation

- Follow existing architecture and coding conventions. Favor reusable, modular, maintainable components and preserve Riyocore’s brand identity.
- Prioritize accessibility, responsiveness, security, and performance. Keep the solution proportionate to the issue and add dependencies only when needed.

### Validation

- Review every acceptance criterion before presenting the work. Use `npm ci` when dependencies need installation. Run `npm run build` and any relevant automated tests available in the repository.
- Identify manual checks relevant to the issue. Use `npm run preview` to inspect the production build when visual or interactive behavior changes. Check direct routes, anchors, keyboard interactions, and responsive layouts where affected.
- Report validation results, failures, and limitations. Summarize changed files and implementation decisions.

### Commits and Pull Requests

- Use Conventional Commits and reference the associated GitHub issue.
- Write a meaningful pull request description with implementation details, testing results, and an acceptance criteria checklist.
- Obtain explicit founder approval before committing, pushing, creating a pull request, merging, deploying, or closing an issue.

### Human Oversight

- The founder retains final authority over architectural decisions, product direction, design, and releases.
- Explain significant tradeoffs before implementing major changes. Request clarification when requirements are materially ambiguous.
- Keep credentials and secrets private.
