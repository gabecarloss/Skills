# Agent Skills

A curated list of skills for coding agents such as Claude Code, Codex and Cursor, selected for adoption, quality and security.

A **skill** is a package of instructions, sometimes with scripts, that teaches an agent how to do a specific task, such as reviewing an interface or editing a video. The agent uses a skill when your request matches it, or when you call it by name. Skills are grouped by category, and each entry gives the install command, the cost, a rating and the known caveats. New entries must show real adoption (at least 1,000 GitHub stars and 10,000 installs on skills.sh), pass a static malware scan and get the top score in an AI review with a fixed rubric. A bot looks for candidates every week and proposes them in a pull request. Nothing is merged automatically.

> [!WARNING]
> Install only from the repository linked in each entry. Fake copies of popular skills and plugins that contain malware have been found.

## Contents

- [Quick start](#quick-start)
- [Find a skill by goal](#find-a-skill-by-goal)
- [Pick one, not both](#pick-one-not-both)
- [Catalog](#catalog)
   - [🔒 Security](#security)
   - [🎨 Frontend](#frontend)
   - [🗄️ Backend](#backend)
   - [🧪 Testing](#testing)
   - [🧹 Code quality](#code-quality)
   - [⚙️ Workflow and engineering](#workflow-and-engineering)
   - [🤖 AI and machine learning](#ai-and-machine-learning)
   - [🎬 Video](#video)
   - [📺 YouTube](#youtube)
   - [🔊 Audio](#audio)
   - [📝 Productivity](#productivity)
   - [📣 Marketing](#marketing)
   - [📦 Complete kits](#complete-kits)
- [Installing skills](#installing-skills)
- [How this list is maintained](#how-this-list-is-maintained)

## Quick start

1. **Find a skill.** If you know the task, start with [Find a skill by goal](#find-a-skill-by-goal). To browse by area, open the [Catalog](#catalog).
2. **Read the entry.** Expand the skill below its category table. The rating says how much to trust it, the cost says whether anything is paid, and the notes say what can go wrong.
3. **Install with the command in the entry.** First time? See [Installing skills](#installing-skills).
4. **Avoid installing two skills that do the same job.** Check [Pick one, not both](#pick-one-not-both).

| Rating | Meaning |
|---|---|
| ⭐ Recommended | Wide adoption and independent or published evidence that it works |
| ✅ Situational | Solid, but niche, paid in part, or tied to a specific service |
| 🧪 Unproven | Little evidence yet, test before relying on it |

## Find a skill by goal

| I want to… | Use | Rating |
|---|---|---|
| Audit the security of my code | [Cloudflare Security Audit](#security) | ⭐ Recommended |
| Build a new UI that does not look AI-made | [Taste Skill](#frontend) (more polished) or [Hallmark](#frontend) (faster) | ⭐ Recommended |
| Review and refine an existing UI | [Impeccable](#frontend) | ⭐ Recommended |
| Check a UI against best practices and accessibility | [Web Design Guidelines](#frontend) | ⭐ Recommended |
| Fluid, Apple-style animations and gestures | [Apple Design](#frontend) | ⭐ Recommended |
| Have the agent use current browser features instead of libraries | [Modern Web Guidance](#frontend) | ⭐ Recommended |
| A consistent look from the start | [Awesome DESIGN.md](#frontend) | ✅ Situational |
| Correct 3D code | [Three.js Skills](#frontend) | ✅ Situational |
| Have the agent test the app in a browser | [agent-browser](#testing) or [Playwright CLI](#testing) | ⭐ Recommended |
| Less unnecessary code | [Ponytail](#code-quality) | ⭐ Recommended |
| Have the agent use current library documentation | [Context7](#code-quality) | ⭐ Recommended |
| Clarify the request before the agent writes code | [Grilling](#workflow-and-engineering) or [Brainstorming](#workflow-and-engineering) | ⭐ Recommended |
| Write a ready-to-paste prompt for another AI tool | [Prompt Master](#workflow-and-engineering) | ✅ Situational |
| Have the agent follow an engineering process | [Superpowers](#workflow-and-engineering) (automatic) or [Matt Pocock Skills](#workflow-and-engineering) (on demand) | ⭐ Recommended |
| Create or improve my own skills | [Skill Creator](#workflow-and-engineering) | ⭐ Recommended |
| Understand a large codebase | [Graphify](#workflow-and-engineering) | ✅ Situational |
| Memory across sessions | [claude-mem](#workflow-and-engineering) | ✅ Situational |
| Discover new skills | [find-skills](#workflow-and-engineering) | ⭐ Recommended |
| Measure the quality of a chatbot, RAG app or agent I am building | [DeepEval](#ai-and-machine-learning) | ✅ Situational |
| Train, evaluate or publish models on Hugging Face | [Hugging Face Skills](#ai-and-machine-learning) | ✅ Situational |
| Make video with code | [Remotion Skills](#video) or [HyperFrames](#video) | ⭐ Recommended |
| A short film with a striking look | [Lemo-Opuscar](#video) | 🧪 Unproven |
| Cut clips from long videos | [Claude Shorts](#video) or [YouTube Clipper](#youtube) | 🧪 Unproven |
| Have the agent watch a video (frames and speech) | [Claude Video](#youtube) | ⭐ Recommended |
| Get the transcript of a YouTube video | [Baoyu YouTube Transcript](#youtube) | ⭐ Recommended |
| Script, title and retention for my channel | [YouTube Agent Skill](#youtube) | 🧪 Unproven |
| Sound effects from text | [Earshot](#audio) | 🧪 Unproven |
| Make a text sound less AI-written | [Humanizer](#productivity) | ⭐ Recommended |
| Have the agent work in my Obsidian vault | [Obsidian Skills](#productivity) | ⭐ Recommended |
| Read or create PDF, Word, PowerPoint and Excel files | [Document skills](#productivity) | ⭐ Recommended |
| Learn a topic over several weeks | [teach](#productivity) | ✅ Situational |
| Find out what people are saying about a topic right now | [last30days](#productivity) | ✅ Situational |
| Market my product | [Corey Haines Marketing Skills](#marketing) | ⭐ Recommended |

## Pick one, not both

Some skills solve the same problem. Running two at once duplicates instructions and wastes tokens.

| Problem | Options | How to choose |
|---|---|---|
| **UI design** | Taste Skill · Impeccable · Hallmark | **Taste**: the most detailed, but slower and more expensive. **Impeccable**: best for critiquing and refining. **Hallmark**: focused on generating new screens. **Web Design Guidelines** only reviews, so it pairs with any of them. |
| **Browser** | agent-browser · Playwright CLI | **agent-browser**: faster and cheaper. **Playwright CLI**: the official route if you already use Playwright in your tests. |
| **Engineering process** | Superpowers · Matt Pocock Skills | **Superpowers**: acts on its own in every session. **Matt Pocock**: commands you call when you want them. |
| **Clarifying the request before coding** | Grilling · Brainstorming | **Grilling**: a long, on-demand interview that records decisions in the repository. **Brainstorming**: automatic, ends in a spec and a plan. Already included in Superpowers. |
| **Memory across sessions** | claude-mem · ECC | ECC has its own memory. If you use ECC, skip claude-mem. |
| **Base for video** | Remotion · HyperFrames | **Remotion**: React, but companies above a certain size pay for a license. **HyperFrames**: HTML, no charge for companies. |
| **Clips for Shorts** | Claude Shorts · YouTube Clipper | **Claude Shorts**: scores the segments and works better for Portuguese-language content. **YouTube Clipper**: more widely used, but its instructions are in Chinese and its bilingual subtitles are Chinese–English. |

## Catalog

Each category has an overview table and one expandable entry per skill. `*` in the Cost column means optional paid parts or restrictions, explained in the entry.

## Security

| Skill | What it does | Cost | Rating |
|---|---|---|---|
| [Cloudflare Security Audit](https://github.com/cloudflare/security-audit-skill) | In-depth security audit | Free | ⭐ Recommended |

<details>
<summary><b>Cloudflare Security Audit</b>: in-depth security audit</summary>

**Rating:** ⭐ Recommended · **Cost:** Free · **Works with:** Claude Code, Codex, Copilot and others

Turns the agent into a security auditor focused on exploitable flaws with real impact.

**What it does:** runs in six phases with isolated subagents (reconnaissance, bug hunting, validation, report, structured output and independent verification). It produces a schema-validated JSON report, and the findings are checked by an agent that took no part in the search, which reduces false positives.

**When to use:** for an in-depth security review of web apps, APIs, services, CLIs, libraries or daemons. Open the agent in the repository and ask for an audit. For a quick check before a release, a checklist skill is cheaper.

> [!CAUTION]
> Use it only on code and systems you own or are authorized to audit. Results are stored outside the project, in `~/security-audit-skill/<repo>/run-N`.

**Install** (add `--global` for all projects)

```bash
npx skills add https://github.com/cloudflare/security-audit-skill --skill security-audit
```

**Repository:** [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) · MIT

</details>

[↑ Back to top](#contents)

## Frontend

| Skill | What it does | Cost | Rating |
|---|---|---|---|
| [Impeccable](https://github.com/pbakaus/impeccable) | Review and refine UI design | Free | ⭐ Recommended |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | Premium UI that does not look AI-made | Free | ⭐ Recommended |
| [Web Design Guidelines](https://github.com/vercel-labs/agent-skills) | Review UI against best practices | Free | ⭐ Recommended |
| [Apple Design](https://github.com/emilkowalski/skills) | Fluid, Apple-style interfaces and animations on the web | Free | ⭐ Recommended |
| [Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) | Current native web APIs, with per-browser support | Free | ⭐ Recommended |
| [Hallmark](https://github.com/Nutlope/hallmark) | Generate UI that does not look AI-made | Free | ⭐ Recommended |
| [Awesome DESIGN.md](https://github.com/VoltAgent/awesome-design-md) | Ready-made design systems for the agent to follow | Free | ✅ Situational |
| [Image to Code](https://github.com/Leonxlnx/taste-skill) | Generates a design image first, then the code | Free* | ✅ Situational |
| [Three.js Skills](https://github.com/CloudAI-X/threejs-skills) | Correct 3D code | Free | ✅ Situational |
| [Expo Skills](https://github.com/expo/skills) | Expo and React Native apps, from code to EAS | Free* | ✅ Situational |

<details>
<summary><b>Impeccable</b>: review and refine UI design</summary>

**Rating:** ⭐ Recommended · **Cost:** Free · **Works with:** Claude Code, Cursor, Codex, Gemini CLI and others

Gives the agent a designer's vocabulary and judgment to plan, review and refine interfaces.

**What it does:** covers typography, color, spacing, responsiveness and interactions, with more than 20 commands and a local detector for visual anti-patterns.

**When to use:** to polish or review an existing UI, or to plan a new one. Start with `/impeccable teach`, which sets up the project's design context.

**Commands:**

| Command | What it does |
|---|---|
| `shape` | Plans before code |
| `audit` · `critique` | Evaluate the UI |
| `polish` | Refines |
| `document` | Generates a DESIGN.md |
| `extract` | Pulls components and tokens into the design system |

**Install**

```bash
npx skills add pbakaus/impeccable
```

In Claude Code you can also use `/plugin marketplace add pbakaus/impeccable`.

**Repository:** [pbakaus/impeccable](https://github.com/pbakaus/impeccable) · Apache-2.0

</details>

<details>
<summary><b>Taste Skill</b>: premium UI that does not look AI-made</summary>

**Rating:** ⭐ Recommended · **Cost:** Free, no API key · **Works with:** Claude Code, Codex, Cursor, Gemini CLI, Windsurf, Copilot and others

An "anti-slop" skill that makes the agent deliver interfaces that look premium instead of generic.

**What it does:** reads the brief before designing and covers layout, typography, color, spacing and motion, with a final check before delivery. Works with any framework (React, Vue, Svelte and others).

**When to use:** for landing pages, portfolios and redesigns. It works best when the request includes references, "vibe" words and the target audience.

**Requirements:** Node 22+ and Chrome, Edge or Chromium

> [!NOTE]
> **Usage cost:** it is the most detailed of the three design skills (the SKILL.md has about 1,200 lines), so it is slower and more expensive. In an independent test it took 13 turns and US$ 2.28, against 2 turns and US$ 0.98 without the skill. See [Pick one, not both](#pick-one-not-both).

> [!WARNING]
> The default version (v2) is marked as experimental. For the original, install `design-taste-frontend-v1`.

**Install**

```bash
npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"
```

**Repository:** [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)

</details>

<details>
<summary><b>Web Design Guidelines</b>: review UI against best practices</summary>

**Rating:** ⭐ Recommended · **Cost:** Free · **Works with:** Claude Code, Codex, Cursor and others

Vercel's skill that reviews your interface code against its Web Interface Guidelines.

**What it does:** checks accessibility, UX, visual hierarchy, interactions and forms. On each review it downloads the latest version of the rules, reads the files you point to and reports problems as `file:line`.

**When to use:** before publishing a page, or when you ask "review my UI", "check accessibility" or "audit the design". If you do not name any files, it asks which ones to review.

**Pairs well with:** Impeccable or Taste. It only reviews and never designs, so one creates and the other checks.

> [!NOTE]
> Needs internet access, because it fetches the updated rules on every use.

**Install**

```bash
npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines
```

**Repository:** [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) · MIT

</details>

<details>
<summary><b>Apple Design (Emil Kowalski)</b>: fluid, Apple-style web motion</summary>

**Rating:** ⭐ Recommended · **Cost:** Free · **Works with:** Claude Code, Codex, Cursor and others

Brings the interface and motion principles Apple presents at WWDC to the web.

**What it does:** based mainly on the talk "Designing Fluid Interfaces". Covers gesture-driven interfaces, spring animations that can be interrupted midway, velocity continuity and momentum when a drag is released, spatial consistency, translucent materials and depth, typography (optical size, letter spacing and line height) and support for reduced motion. Everything uses CSS, Pointer Events, `requestAnimationFrame` and libraries such as Motion/Framer Motion.

**When to use:** when building or reviewing a draggable sheet, swipe actions, gesture menus or any animation that should feel physical and natural.

**Pairs well with** other skills by the same author:
- `emil-design-eng`: the main one, about animation and design
- `animate`: creates an animation with the right curve and duration
- `review-animations` · `improve-animations`: audit the project's animations
- `pick-ui-library`: picks reliable libraries instead of reinventing components

> [!TIP]
> Called without a concrete question, it only replies that it is ready, so ask for the interaction you want right away. It is for the web: for native iPhone and Mac apps, use Apple HIG Skills.

**Install**

```bash
npx skills add https://github.com/emilkowalski/skills --skill apple-design
# or the whole pack:
npx skills@latest add emilkowalski/skills
```

**Repository:** [emilkowalski/skills](https://github.com/emilkowalski/skills) · MIT

</details>

<details>
<summary><b>Modern Web Guidance</b>: current native web APIs</summary>

**Rating:** ⭐ Recommended · **Cost:** Free · **Works with:** Claude Code, Codex, Cursor, Gemini CLI and others

A skill from the Chrome team that makes the agent use current browser features instead of libraries and workarounds.

**What it does:** before writing frontend HTML, CSS or JavaScript, the agent searches about 200 guides for the native API that solves the problem (`<dialog>`, popover, view transitions, container queries and others), with support in each browser and a fallback where support is missing. It ships with a `chrome-extensions` skill for Manifest V3 extensions and Chrome Web Store publishing.

**When to use:** when building web interfaces, so the agent does not reinvent what the browser already does or use an unsupported API. It acts while implementing; to review a finished UI, use Web Design Guidelines.

**Adoption:** about 108k installs on skills.sh and a new version every week. In Google's own published evaluations, Claude Code's success rate on frontend tasks rises from 54% to 93% with the skill.

**Requirements:** Node.js 22+

> [!WARNING]
> - **Telemetry is on by default:** it sends Google the agent name, the guides consulted and the searches made. To turn it off, set `DISABLE_TELEMETRY=1` or pass `--telemetry=false`.
> - On every use the skill runs `npx modern-web-guidance@latest`, which downloads the latest version of the package.
> - It describes itself as mandatory for every frontend HTML, CSS or JS task, so it loads on almost every request of that kind.

**Install** (Claude Code)

```
/plugin marketplace add GoogleChrome/modern-web-guidance
/plugin install modern-web-guidance@googlechrome
```

Other agents:

```bash
npx skills add GoogleChrome/modern-web-guidance
```

**Repository:** [GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) · Apache-2.0

</details>

<details>
<summary><b>Hallmark</b>: generate UI that does not look AI-made</summary>

**Rating:** ⭐ Recommended · **Cost:** Free · **Works with:** Claude Code, Codex, Cursor, OpenCode

Stops the agent from generating interfaces that look "made by AI".

**What it does:** avoids generic layouts, colors and typography, and includes 50 ready-made themes.

**When to use:** when creating a new app or landing page, or with the `audit`, `redesign` and `study` commands. It focuses on generating new screens, while Impeccable focuses on critique and refinement. In most cases one of the two is enough.

**Install** (also updates)

```bash
npx skills add nutlope/hallmark
```

**Repository:** [Nutlope/hallmark](https://github.com/Nutlope/hallmark) · MIT

</details>

<details>
<summary><b>Awesome DESIGN.md</b>: ready-made design systems</summary>

**Rating:** ✅ Situational · **Cost:** Free · **Works with:** any agent that reads project files

A library of DESIGN.md files inspired by the look of well-known companies (Stripe, Linear, Vercel, Claude, Figma, IBM and others).

**What it does:** a DESIGN.md is a Markdown file at the project root with the design tokens (colors, typography, spacing) and the visual philosophy, which the agent follows when building interfaces. Swapping the file changes the style of the result without changing the prompt.

**When to use:** when you want a consistent, defined look from the start instead of letting the agent choose. Good for MVPs, dashboards and landing pages.

**How to use:**
1. Pick a style in the repository (or at getdesign.md).
2. Save it as `DESIGN.md` at the project root.
3. Ask the agent: *"build this page following DESIGN.md"*.

**Pairs well with:** Impeccable (`/impeccable document` generates a DESIGN.md for your own project) and Web Design Guidelines (to review the result).

> [!WARNING]
> Use it as a starting point and adapt it to your brand. Copying a real company's look in a public product can cause trademark problems.

**Install:** nothing to install, just copy the file.

**Repository:** [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)

</details>

<details>
<summary><b>Image to Code</b>: design image first, then code</summary>

**Rating:** ✅ Situational · **Cost:** Free (the image generator may be paid) · **Works with:** Codex and Claude Code

Generates an image of the design first and only then writes code that matches it.

**What it does:** before writing code, the agent generates an image of the page, analyzes it and implements the frontend keeping the layout, spacing, section order, typography and component style. This keeps the result from sliding into generic layouts.

**When to use:** for landing pages, hero sections and pages where visual fidelity matters more than speed.

**Pairs well with:** Taste Skill, by the same author.

> [!WARNING]
> Despite the name, it does **not** turn your screenshot into code: it generates the design first. Image generation is required. Without a generator available, it only describes the design and quality drops. It was written with Codex in mind, which already generates images. In Claude Code you need to connect a generator.

**Install**

```bash
npx skills add https://github.com/Leonxlnx/taste-skill --skill image-to-code
```

**Repository:** [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) (`skills/image-to-code-skill`) · MIT

</details>

<details>
<summary><b>Three.js Skills</b>: correct 3D code</summary>

**Rating:** ✅ Situational · **Cost:** Free

Accurate knowledge of the Three.js API so the agent stops inventing 3D code.

**What it does:** covers constructors, imports, patterns and performance, split by topic: fundamentals, loaders (GLTF, Draco), animation, shaders, post-processing and interaction.

**When to use:** in web projects with 3D scenes, models, shaders or effects.

**Install:** clone the repository and copy the `.claude/skills` folder into your project.

**Repository:** [CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills) · MIT

</details>

<details>
<summary><b>Expo Skills</b>: Expo and React Native, from code to EAS</summary>

**Rating:** ✅ Situational · **Cost:** Free* · **Works with:** Claude Code, Codex, Cursor, OpenCode, GitHub Copilot, Windsurf, Gemini and others

Expo's skills to build, publish, update and debug Expo and React Native apps.

**What it does:** skills for Expo Router, animations, native UI, data fetching, native modules, SDK upgrades and EAS (builds, stores, EAS Update, workflows). The EAS Update skill says to use `update:configure` instead of writing `updates.url` and `runtimeVersion` by hand, and explains when an OTA update is enough and when a new build is needed.

**When to use:** for any Expo or EAS task, such as building screens with Expo Router, setting up OTA updates, uploading to TestFlight or upgrading the SDK. The `expo-overview` skill is the entry point and points to the right skill.

> [!NOTE]
> - The service skills use EAS, which has a free plan with limits and paid plans. Each one opens with a cost notice. Local builds are free.
> - The plugin includes Expo's MCP server, which connects to an external address.

**Install**

```bash
npx skills@latest add expo/skills --skill '*'
```

In Claude Code you can also install the plugin:

```bash
claude plugin install expo@claude-plugins-official
```

**Repository:** [expo/skills](https://github.com/expo/skills) · MIT

</details>

[↑ Back to top](#contents)

## Backend

| Skill | What it does | Cost | Rating |
|---|---|---|---|
| [Cloudflare Skills](https://github.com/cloudflare/skills) | Build and run apps on Cloudflare (Workers and more) | Free* | ✅ Situational |
| [Supabase Agent Skills](https://github.com/supabase/agent-skills) | Auth, RLS and Postgres on Supabase without the usual traps | Free | ✅ Situational |

<details>
<summary><b>Cloudflare Skills</b>: build and run apps on Cloudflare</summary>

**Rating:** ✅ Situational · **Cost:** Free* · **Works with:** Claude Code, Codex, Cursor, VS Code/GitHub Copilot, OpenCode

Cloudflare's official skills for building apps on Workers, the Agents SDK and the rest of the platform.

**What it does:** helps the agent pick Cloudflare products for what you describe and choose between the `cf` CLI and Wrangler for each project. Covers Workers, Durable Objects, Turnstile, Cloudflare One and others. It tells the agent to check the current documentation before quoting limits or API fields, and to use `--dry-run` before commands that change resources.

**When to use:** when starting or maintaining a project on Cloudflare, investigating a 52x or 1xxx error page, or when an agent needs to reach a URL protected by Cloudflare Access with a service token.

> [!NOTE]
> The plugin includes Cloudflare's official MCP server, which connects to an external address. The skills are free, but the platform's products have their own pricing.

**Install**

```bash
npx skills add https://github.com/cloudflare/skills
```

In Claude Code you can also use the plugin marketplace:

```
/plugin marketplace add cloudflare/skills
/plugin install cloudflare@cloudflare
```

**Repository:** [cloudflare/skills](https://github.com/cloudflare/skills) · Apache-2.0

</details>

<details>
<summary><b>Supabase Agent Skills</b>: Auth, RLS and Postgres on Supabase</summary>

**Rating:** ✅ Situational · **Cost:** Free · **Works with:** Claude Code, GitHub Copilot, Cursor, Cline and others

Supabase's skills for working with Auth, RLS, Edge Functions and Postgres without falling into security traps.

**What it does:** the `supabase` skill tells the agent to check the changelog and current documentation before implementing, verify each fix with a test query and follow a security checklist. The checklist includes not using `user_metadata` in authorization decisions, enabling RLS on exposed tables and creating views with `security_invoker`. `supabase-postgres-best-practices` adds rules on indexes, connections, locking and RLS, with examples of wrong and right SQL.

**When to use:** when working with any Supabase product, debugging login, sessions, JWT or RLS, writing migrations or investigating slow queries.

> [!NOTE]
> The plugin includes Supabase's MCP server, which connects to an external address.

**Install**

```bash
npx skills add supabase/agent-skills
```

**Repository:** [supabase/agent-skills](https://github.com/supabase/agent-skills) · MIT

</details>

[↑ Back to top](#contents)

## Testing

| Skill | What it does | Cost | Rating |
|---|---|---|---|
| [Playwright CLI](https://github.com/microsoft/playwright-cli) | The agent drives a browser to test | Free | ⭐ Recommended |
| [agent-browser](https://github.com/vercel-labs/agent-browser) | The agent drives a browser (fast, written in Rust) | Free* | ⭐ Recommended |

> [!TIP]
> **agent-browser** and **Playwright CLI** do almost the same job. Pick one.

<details>
<summary><b>Playwright CLI</b>: the agent drives a browser to test</summary>

**Rating:** ⭐ Recommended · **Cost:** Free · **Works with:** Claude Code, GitHub Copilot, Cursor and others

Microsoft's official skill for the agent to control a real browser.

**What it does:** teaches the agent to use `playwright-cli` to open pages, click, fill in forms, take screenshots, read the console and network requests, and run Playwright code directly on the page. The accessibility tree is saved to disk and the agent receives only a summary, which uses far fewer tokens than the Playwright MCP.

**When to use:** for the agent to test what it just built (flows, forms, validation), reproduce bugs, check the UI visually or automate tasks on websites.

**Requirements:** Node and a browser installed by Playwright (`npx playwright install chromium`)

> [!NOTE]
> **CLI vs MCP:** both do the same thing, but Microsoft built the CLI for coding agents because it is cheaper to run. Use only one.

**Install** (in the current project)

```bash
npm install -g @playwright/cli
playwright-cli install --skills
# alternative:
npx skills add https://github.com/microsoft/playwright-cli --skill playwright-cli
```

**Repository:** [microsoft/playwright-cli](https://github.com/microsoft/playwright-cli)

</details>

<details>
<summary><b>agent-browser</b>: fast browser control, written in Rust</summary>

**Rating:** ⭐ Recommended · **Cost:** Free and local (cloud integrations are paid and optional) · **Works with:** Claude Code, Codex, Cursor and any agent that reads SKILL.md

Vercel's CLI, written in Rust, for the agent to control a real Chrome. It is the most installed skill on skills.sh.

**What it does:** opens pages, clicks, fills in forms, extracts text and data, takes screenshots and waits for elements. Instead of reading raw HTML, the agent gets a snapshot of the accessibility tree with short references for each element (`@e1`, `@e2`...) and uses them to interact, spending about 200 to 400 tokens per page. It does not depend on Playwright or Puppeteer.

**When to use:** to test end-to-end flows on a running site, automate multi-step web tasks or extract data from pages behind your own login.

**Compared with Playwright CLI:** faster and cheaper. Prefer Playwright CLI if you already use Playwright in your tests.

> [!NOTE]
> The installed skill is only a pointer. The instructions come from the CLI itself (`agent-browser skills get core`), so they always match the installed version. The Vercel Sandbox and AWS AgentCore integrations are paid.

**Install** (downloads Chrome the first time)

```bash
npm i -g agent-browser && agent-browser install
npx skills add vercel-labs/agent-browser
# on a Mac you can also use:
brew install agent-browser
```

**Repository:** [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) · Apache-2.0

</details>

[↑ Back to top](#contents)

## Code quality

| Skill | What it does | Cost | Rating |
|---|---|---|---|
| [Ponytail](https://github.com/DietrichGebert/ponytail) | Less unnecessary code | Free | ⭐ Recommended |
| [Context7](https://github.com/upstash/context7) | Current library docs, no invented APIs | Free | ⭐ Recommended |

<details>
<summary><b>Ponytail</b>: less unnecessary code</summary>

**Rating:** ⭐ Recommended · **Cost:** Free · **Works with:** Claude Code, Codex, Cursor, OpenCode, Gemini and others

Makes the agent write the minimum code needed.

**What it does:** prefers what already exists (native HTML, the standard library, the project's dependencies) while keeping validation, error handling, security and accessibility. Shortcuts are marked with a `ponytail:` comment.

**When to use:** when the agent creates unnecessary abstractions, classes and libraries, or to save tokens and time.

**Commands:**

| Command | What it does |
|---|---|
| `/ponytail` | Turns it on (`/ponytail off` turns it off) |
| `/ponytail-review` · `/ponytail-audit` | Point out what to cut |
| `/ponytail-debt` | Lists pending shortcuts |
| `/ponytail-help` | Help |

**Evidence:** the author says code shrinks by about 54%. An independent JetBrains test measured about 15% less code and 10% lower cost, with larger gains where the agent would otherwise overbuild.

**Install** (Claude Code, needs Node on the PATH)

```
/plugin marketplace add DietrichGebert/ponytail
/plugin install ponytail@ponytail
```

**Repository:** [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) · MIT

</details>

<details>
<summary><b>Context7</b>: current library docs, no invented APIs</summary>

**Rating:** ⭐ Recommended · **Cost:** Free (account required; signing in raises the limits) · **Works with:** Claude Code, Cursor, OpenCode and any agent with a terminal or MCP

Fetches the current documentation of a library before the agent writes code, so it does not invent APIs or use old versions.

**What it does:** when you use a library, the agent looks up its current documentation in an index hosted by Upstash instead of relying on what it learned in training. It works in two ways:

| Mode | How it works |
|---|---|
| **Skill + CLI** (`ctx7`) | The agent runs `ctx7 library` and `ctx7 docs` in the terminal. No MCP needed. |
| **MCP server** | The agent calls the Context7 tools directly |

You can name the exact library in the request, such as *"use context7 with /vercel/next.js for the app router"*. `ctx7` also searches, installs and generates skills (`ctx7 skills search`, `ctx7 skills suggest`), which helps with curating this repository.

**When to use:** in projects with fast-moving libraries, or when upgrading to a version newer than the model's knowledge.

**Evidence:** in an independent test with an SDK version newer than the model, Claude Code got 0 of 9 attempts right without Context7 and 7 of 9 with it.

**MCP or CLI?** Both use little context. Use the MCP where the agent supports MCP, and the skill with the CLI in any agent that has a terminal.

> [!WARNING]
> - Setup signs in to your Context7 account and creates an API key.
> - Your queries go to Context7's servers, so avoid pasting confidential code into requests.
> - Copies of the repository exist under other accounts. Use the one from `upstash`.

**Install** (Claude Code; choose CLI or MCP, and `--cli` goes straight to the skill)

```bash
npx ctx7 setup --claude
```

Or as a plugin:

```
/plugin marketplace add upstash/context7
/plugin install context7@context7-marketplace
```

Other agents: replace `--claude` with `--cursor`, `--opencode` or `--universal`. To remove: `npx ctx7 remove`.

**Repository:** [upstash/context7](https://github.com/upstash/context7) · MIT

</details>

[↑ Back to top](#contents)

## Workflow and engineering

| Skill | What it does | Cost | Rating |
|---|---|---|---|
| [Matt Pocock Skills](https://github.com/mattpocock/skills) | TDD, diagnosis, PRD | Free | ⭐ Recommended |
| [Grilling](https://github.com/mattpocock/skills) | The agent questions you before coding | Free | ⭐ Recommended |
| [find-skills](https://github.com/vercel-labs/skills) | The agent finds and installs skills for you | Free | ⭐ Recommended |
| [Superpowers](https://github.com/obra/superpowers) | A complete engineering process | Free | ⭐ Recommended |
| [Brainstorming](https://github.com/obra/superpowers) | A design you approve before any code | Free | ⭐ Recommended |
| [Skill Creator](https://github.com/anthropics/claude-plugins-official) | Create, test and improve your own skills | Free | ⭐ Recommended |
| [Prompt Master](https://github.com/nidhinjs/prompt-master) | Turns loose ideas into a ready prompt for any AI tool | Free | ✅ Situational |
| [Graphify](https://github.com/safishamsi/graphify) | A map of the codebase | Free* | ✅ Situational |
| [claude-mem](https://github.com/thedotmack/claude-mem) | Memory across agent sessions | Free* | ✅ Situational |

<details>
<summary><b>Matt Pocock Skills</b>: TDD, diagnosis, PRD</summary>

**Rating:** ⭐ Recommended · **Cost:** Free · **Works with:** Claude Code, Codex and others

The skills Matt Pocock uses day to day for disciplined engineering work.

**What it does:** fixes common agent failures, such as misreading the request or structuring code poorly. You choose which ones to install:

| Skill | What it does |
|---|---|
| `tdd` | Red-green-refactor cycle, one vertical slice at a time |
| `diagnose` | Investigates hard bugs and performance regressions methodically (reproduce, minimize, hypothesize, instrument, fix, regression test) |
| `to-prd` | Turns the conversation into a PRD |
| `improve-codebase-architecture` | Points out design improvements and produces an HTML report |
| `zoom-out` | High-level view of an unfamiliar piece of code |
| `git-guardrails-claude-code` | Hooks that block dangerous git commands (push, reset --hard, clean) |
| `caveman` | Ultra-compressed replies, with about 75% fewer tokens |
| `ask-matt` | Tells you which skill fits your situation |

[Grilling](#workflow-and-engineering) and [teach](#productivity) are also part of the pack.

**When to use:** in serious projects, when you want the agent to follow a process (PRD, issues, TDD, diagnosis) before writing code. If you already use Superpowers, pick one of the two.

**Install**

```bash
npx skills@latest add mattpocock/skills
```

Pick the skills (include `setup-matt-pocock-skills`) and run `/setup-matt-pocock-skills` once per repository.

**Repository:** [mattpocock/skills](https://github.com/mattpocock/skills)

</details>

<details>
<summary><b>Grilling (grill-me and grill-with-docs)</b>: the agent questions you first</summary>

**Rating:** ⭐ Recommended · **Cost:** Free · **Works with:** Claude Code, Codex and others

Before any code is written, the agent questions you about the plan until every decision is settled.

**What it does:** asks detailed questions about the plan or design, one round at a time and always with a recommended answer, until every branch of the decision tree is resolved. It targets the most common cause of agent mistakes: a poorly explained request.

**Commands:**

| Command | What it does |
|---|---|
| `/grill-me` | The interview only. Works for any plan, including outside code. |
| `/grill-with-docs` | The same interview applied to the repository. It checks the plan against the domain model and, as decisions close, updates the glossary (`CONTEXT.md`) and records ADRs (`docs/adr/`). |

**When to use:** before starting a feature or a large change. It is the first step of Matt's flow: **grill-with-docs → spec → tickets → implementation → code review**.

**Grilling vs Brainstorming:** both clarify the request before coding. Grilling runs on demand and records decisions in the repository. [Brainstorming](#workflow-and-engineering) is automatic and ends in a spec and a plan. Pick one.

> [!IMPORTANT]
> `grill-with-docs` only works together with the `grilling` and `domain-modeling` skills, so install all three. It writes files into the repository and only runs when you type the command.

**Install** (for `grill-me`, add `--skill=grill-me`)

```bash
npx skills@latest add mattpocock/skills --skill=grill-with-docs --skill=grilling --skill=domain-modeling
```

**Repository:** [mattpocock/skills](https://github.com/mattpocock/skills) · MIT

</details>

<details>
<summary><b>find-skills</b>: the agent finds and installs skills</summary>

**Rating:** ⭐ Recommended · **Cost:** Free · **Works with:** Claude Code, Codex, Cursor and any agent compatible with skills.sh

Turns the agent into a skill search tool.

**What it does:** when you ask "how do I do X?" or "is there a skill for X?", it searches the skills.sh registry (`npx skills find <term>`), shows the options with what each one does, the install command and the link, and installs one if you approve.

**When to use:** to discover new skills without leaving the agent, or when you are about to do something common and want to know whether a skill for it already exists.

**Requirements:** Node.js

> [!WARNING]
> Recent versions check quality before recommending (preferably more than a thousand installs, official sources such as `vercel-labs`, `anthropics` and `microsoft`, and GitHub stars). Still, check the repository before installing: fake copies of popular skills with malware already exist.

**Install**

```bash
npx skills add vercel-labs/skills --skill find-skills
```

**Repository:** [vercel-labs/skills](https://github.com/vercel-labs/skills)

</details>

<details>
<summary><b>Superpowers</b>: a complete engineering process</summary>

**Rating:** ⭐ Recommended · **Cost:** Free · **Works with:** Claude Code, Cursor, Codex, OpenCode, Gemini CLI, Copilot CLI and others

Jesse Vincent's (obra) pack that gives the agent a disciplined engineering process, applied automatically in every session.

**What it does:** brainstorming to refine the design before coding (`/superpowers:brainstorm`, see Brainstorming), step-by-step planning and execution, TDD, systematic debugging, requesting and receiving code review, and a skill to create and test your own skills. At the start of each session a hook loads the `using-superpowers` skill, so the agent finds and uses the right skill for each task without you calling it.

**When to use:** when you want the agent to always follow the same method (understand, plan, test, review) before writing code.

> [!NOTE]
> **Superpowers vs Matt Pocock:** they tackle the same problem. Superpowers acts on its own in every session; Matt Pocock's skills run on demand. Using both tends to duplicate instructions, so pick one as your base.

**Install** (Claude Code; it is in Anthropic's official marketplace)

```
/plugin install superpowers@claude-plugins-official
```

Alternative:

```
/plugin marketplace add obra/superpowers-marketplace
/plugin install superpowers@superpowers-marketplace
```

**Repository:** [obra/superpowers](https://github.com/obra/superpowers)

</details>

<details>
<summary><b>Brainstorming</b>: a design you approve before any code</summary>

**Rating:** ⭐ Recommended · **Cost:** Free · **Works with:** Claude Code, Codex, Cursor, Copilot, Gemini CLI and others

The collaborative design skill from Superpowers, installed on its own. No code is written until you approve the design.

**What it does:** before building anything, the agent checks what it actually knows about the request. If the request is simple and clear, it just does it. If something important is missing, it holds off on implementation and leads a conversation: it explores the project context, asks clarifying questions, proposes approaches, presents the design, writes the spec, reviews it with you and only continues with your approval. It can use a visual aid for mockups, diagrams and layout comparisons. At the end it calls the `writing-plans` skill to turn the spec into an implementation plan.

**When to use:** before any feature, component or behavior change where the "what" and "why" are still unclear.

**Adoption:** about 458k installs on skills.sh; passed all three of the site's security audits (Gen Agent Trust Hub, Socket and Snyk).

> [!IMPORTANT]
> - **If you already use [Superpowers](#workflow-and-engineering),** do not install it again: it is already in the pack.
> - **Installed on its own,** it calls `writing-plans` at the end, so install both.
> - **It overlaps with [Grilling](#workflow-and-engineering):** both clarify the request before coding, so pick one.

> [!WARNING]
> There are dozens of copies with the same name on skills.sh. Install from `obra/superpowers`.

**Install**

```bash
npx skills add https://github.com/obra/superpowers --skill brainstorming --skill writing-plans
```

**Repository:** [obra/superpowers](https://github.com/obra/superpowers)

</details>

<details>
<summary><b>Skill Creator</b>: create, test and improve your own skills</summary>

**Rating:** ⭐ Recommended · **Cost:** Free · **Works with:** Claude Code (full), claude.ai (reduced version), Codex, Cursor and others

Anthropic's official skill to create, test and improve your own skills, with evidence that the skill works.

**What it does:** runs the whole cycle of building a skill. It finds out what you want (by asking, or by extracting a process you just went through with the agent), writes the draft SKILL.md with its support folders (`scripts/`, `references/`, `assets/`), writes 2 to 3 realistic prompts and runs each one with and without the skill, then shows the results in an HTML viewer with outputs side by side, where you leave comments, plus a benchmark of pass rate, time and tokens. It rewrites the skill from your feedback and repeats until it is good. Finally it optimizes the description (the text that decides when the agent uses the skill) by testing prompts that should and should not trigger it.

**When to use:** to turn a process you repeat into a skill, to fix a skill the agent ignores or misuses, or to prove with numbers that a new version beats the old one. Examples: `/skill-creator`, *"turn what we just did into a skill"* or *"my deploy skill is almost never used, improve its description"*.

**Modes:**

| Request | What it does |
|---|---|
| Create from scratch | Interview → draft → tests → your review → new version |
| Improve an existing skill | Keeps a copy of the old version and compares it with the new one |
| Optimize the description | Creates 20 test prompts, holds some back for validation and runs up to 5 rounds, picking the best version by the validation prompts |
| Blind comparison | An independent agent judges two outputs without knowing which is which |

**Where it works best:**

| Environment | What you can do |
|---|---|
| Claude Code | Everything: parallel tests, with/without comparison, benchmark, viewer and description optimization |
| claude.ai | Draft, one-by-one tests and review in the conversation. No benchmark, no with/without comparison and no description optimization. |
| Other agents | The draft works. The evaluation loop depends on Claude Code's `claude -p`. |

**Pairs well with:** [Superpowers](#workflow-and-engineering), which has its own skill for creating and testing skills (pick one of the two for that). Its tests also serve as evidence before giving one of your own skills a ⭐ rating.

**Requirements:** Python (for the benchmark, the viewer and packaging)

> [!NOTE]
> It uses a lot of tokens. Each round runs every test twice (with and without the skill), and description optimization repeats each prompt three times per round. If you only want a quick draft, say so and it skips the evaluation.

> [!WARNING]
> It also ships inside the `example-skills` pack of the `anthropics/skills` repository. Install it one way only, or it shows up twice and wastes context. `claude plugin update` has been reported to say it is already on the latest version without actually updating. If in doubt, uninstall and install again.

**Install** (Claude Code)

```
/plugin install skill-creator@claude-plugins-official
```

Other agents:

```bash
npx skills add anthropics/claude-plugins-official --skill skill-creator
```

**Repository:** [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official) · Apache-2.0

</details>

<details>
<summary><b>Prompt Master</b>: loose ideas into a ready prompt</summary>

**Rating:** ✅ Situational · **Cost:** Free · **Works with:** claude.ai (recommended by the author), Claude Code and others

Turns a loose request into a lean prompt, ready for the AI tool you are going to use.

**What it does:** takes a messy idea and returns a single optimized prompt in eight steps. It detects the target tool, extracts the intent (task, input, output, constraints, definition of done and so on), asks **at most 3 questions** when something essential is missing, picks the right prompt template, applies only safe techniques, checks the latest models when the request depends on them, cuts every word that does not change the result, and delivers a copy-ready block with one line explaining the strategy.

It has profiles for more than 30 tools (Claude Code, Cursor, Codex, ChatGPT, Midjourney, Sora, ElevenLabs, n8n and others) and detects 37 patterns that waste credits, such as a vague request, no definition of done or an agent with no file limit. In long conversations it builds a "memory block" of decisions already made, so the next prompt does not contradict earlier ones.

**When to use:** when you are about to ask an agent (or another AI) for something big and want to get it right on the first try. Example: *"write a prompt for Claude Code to build a REST API, ask me whatever you need"*, or `/prompt-master` followed by the idea.

**Compared with Grilling and Brainstorming:** Prompt Master produces a **prompt** for you to paste into another tool, with few questions. [Grilling](#workflow-and-engineering) and [Brainstorming](#workflow-and-engineering) keep the conversation going until the plan is settled and then carry it out in the agent itself.

**Adoption:** about 16k GitHub stars. Passed Skillselion's 3 security scans. There is no independent test of its effectiveness, hence the ✅ rating.

> [!NOTE]
> At version 1.8.0, already updated for current models. It deliberately leaves out techniques that tend to give unpredictable answers, such as Tree of Thought and prompt chaining.

> [!WARNING]
> Other skills with the same name by other authors exist on skills.sh. Install from the `nidhinjs` repository.

**Install**

- **claude.ai** (recommended by the author): download the repository as a ZIP and upload it as a skill in Settings.
- **Claude Code:**

```bash
mkdir -p ~/.claude/skills
git clone https://github.com/nidhinjs/prompt-master.git ~/.claude/skills/prompt-master
```

- **Other agents:**

```bash
npx skills add https://github.com/nidhinjs/prompt-master --skill prompt-master
```

**Repository:** [nidhinjs/prompt-master](https://github.com/nidhinjs/prompt-master) · MIT

</details>

<details>
<summary><b>Graphify</b>: a map of the codebase</summary>

**Rating:** ✅ Situational · **Cost:** Free* (reading code is free; documents use your plan)

Turns the project into a knowledge graph that the agent queries instead of grepping everything.

**What it does:** reads code, docs, PDFs and images and generates an interactive `graph.html`, a `GRAPH_REPORT.md` with the main concepts and a `graph.json` for queries.

**When to use:** in large or unfamiliar codebases, so the agent understands the architecture before changing anything. It is not worth it in small projects.

> [!NOTE]
> The pass over documents uses a model and counts against your plan. The cloud service is a separate product.

**Install** (the package name has two "y"s)

```bash
uv tool install graphifyy
graphify install
```

Then, in the agent, run `/graphify .`

**Repository:** [safishamsi/graphify](https://github.com/safishamsi/graphify) · Apache-2.0

</details>

<details>
<summary><b>claude-mem</b>: memory across agent sessions</summary>

**Rating:** ✅ Situational · **Cost:** Free and local (CMEM Pro, hosted, is paid and optional) · **Works with:** Claude Code, Codex, Gemini CLI, OpenCode, Copilot and others

Persistent memory for the agent, so it does not reread what it already analyzed or repeat mistakes you already corrected.

**What it does:** during a session it records what the agent does (files read, tools used, decisions), compresses this with AI into structured observations and stores them in a local database (`~/.claude-mem/claude-mem.db`). In the next session it injects the relevant context automatically. It has history search (the `mem-search` skill) and a dashboard at `http://localhost:37777` to watch memories being created.

**When to use:** in long projects, or when you switch between several codebases and are tired of re-explaining the context.

**Requirements:** Node 20+ (Bun and uv are installed automatically)

> [!WARNING]
> - Compression uses your Claude plan by default. You can point it at a cheaper or free model (Gemini Flash Lite, OpenRouter).
> - Install with `/plugin` or `npx claude-mem install`. `npm install -g claude-mem` installs only the library, without the hooks.
> - If you use ECC, it already has memory across sessions, so avoid running both.

**Install** (Claude Code; restart Claude Code afterwards)

```
/plugin marketplace add thedotmack/claude-mem
/plugin install claude-mem
```

For other agents: `npx claude-mem install --ide <agent>`

**Repository:** [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)

</details>

[↑ Back to top](#contents)

## AI and machine learning

| Skill | What it does | Cost | Rating |
|---|---|---|---|
| [DeepEval](https://github.com/confident-ai/deepeval) | Evals for chatbots, RAG and agents in Python | Free* | ✅ Situational |
| [Hugging Face Skills](https://github.com/huggingface/skills) | Models, datasets, Spaces and training on Hugging Face | Free* | ✅ Situational |

<details>
<summary><b>DeepEval</b>: evals for chatbots, RAG and agents</summary>

**Rating:** ✅ Situational · **Cost:** Free (metrics pay for calls to an LLM judge) · **Works with:** Claude Code, Cursor and others

Confident AI's skills to build and run evaluations (evals) of AI apps in Python with DeepEval.

**What it does:**

| Skill | What it does |
|---|---|
| `deepeval` | Builds an eval suite with pytest, generates reference test cases from your documents and runs an improvement loop |
| `deepeval-tracing` | Instruments the app with `@observe` and integrations such as LangGraph and CrewAI |
| `deepeval-otel` | Sends traces over OpenTelemetry to Confident AI, without the DeepEval package |

**When to use:** when you build a chatbot, RAG app or agent in Python and want to measure answer quality on every change instead of checking by eye.

**Requirements:** Python 3.10+ and `pip install -U deepeval`

> [!WARNING]
> - Every metric uses an LLM as judge (OpenAI by default; Anthropic, Gemini or a local model also work), and the provider charges for those calls.
> - The library sends telemetry by default. To turn it off: `export DEEPEVAL_TELEMETRY_OPT_OUT=1`.
> - The skills encourage sending results and traces to Confident AI, the maintainer's service, which has paid plans. `deepeval-otel` only works with an account there.

**Install** (Claude Code)

```
/plugin install deepeval@claude-plugins-official
```

Other agents:

```bash
npx skills add confident-ai/deepeval --skill deepeval
```

**Repository:** [confident-ai/deepeval](https://github.com/confident-ai/deepeval) · Apache-2.0

</details>

<details>
<summary><b>Hugging Face Skills</b>: models, datasets, Spaces and training</summary>

**Rating:** ✅ Situational · **Cost:** Free (training on HF Jobs requires a paid plan) · **Works with:** Claude Code, Codex, Gemini CLI, Cursor and others

Hugging Face's official skills for the agent to work on the Hub: models, datasets, Spaces and cloud training.

**What it does:** `hf-cli` teaches the `hf` CLI to download, upload and manage repositories on the Hub. The other skills cover fine-tuning of language models (TRL) and vision models on HF Jobs, datasets, Spaces with Gradio and ZeroGPU, papers, local models and Transformers.js in the browser, with real commands and a script to estimate the training cost.

**When to use:** when you train, evaluate or publish models and datasets on Hugging Face and want the agent to do it for you.

**Requirements:** a Hugging Face account, the `hf` CLI and `uv`

> [!CAUTION]
> - **Cost:** training runs on HF Jobs, which requires a Pro, Team or Enterprise plan and bills GPU time. Ask the agent for the estimated cost before submitting a job.
> - **Install from the repository:** the version in Anthropic's official marketplace is outdated and includes an old training skill that tells the agent to submit the paid job right away, without confirming.
> - **Uploads:** new repositories on the Hub are public by default. Ask for `private` when needed.
> - **Token and AWS:** the skills use a Hugging Face token with write permission, and the `hf-cloud-*` skills create permissions (IAM roles) in your AWS account.

**Install** (Claude Code, main skill only)

```
/plugin marketplace add huggingface/skills
/plugin install hf-cli@huggingface-skills
```

Add the others one at a time with `hf skills add <name>`. In other agents:

```bash
npx skills add huggingface/skills --skill hf-cli
```

**Repository:** [huggingface/skills](https://github.com/huggingface/skills) · Apache-2.0

</details>

[↑ Back to top](#contents)

## Video

| Skill | What it does | Cost | Rating |
|---|---|---|---|
| [Remotion Skills](https://github.com/remotion-dev/skills) | Video with React | Free* | ⭐ Recommended |
| [HyperFrames](https://github.com/heygen-com/hyperframes) | Video with HTML | Free* | ⭐ Recommended |
| [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) | Short films made only with code, in dozens of styles | Free | 🧪 Unproven |
| [FFmpeg Skill](https://github.com/kajisho5/ffmpeg-skill) | Local editing with FFmpeg | Free | 🧪 Unproven |
| [Claude Shorts](https://github.com/AgriciDaniel/claude-shorts) | Clips from long videos | Free* | 🧪 Unproven |
| [explainroo](https://github.com/vincentsch/explainroo) | Narrated explainer videos | Free* | 🧪 Unproven |
| [Ghost Editor](https://github.com/kurbaitaev/ghost-editor) | Talking-head reels (Mac) | Free* | 🧪 Unproven |
| [motion-video-kit](https://github.com/echris6/motion-video-kit) | Commercials for businesses | Free* | 🧪 Unproven |
| [Motion Skills](https://github.com/iart-ai/motion-skills) | Packs by type of video | Free* | 🧪 Unproven |
| [Awesome Claude Video Skills](https://github.com/zhuyansen/awesome-claude-video-skills) | Index of video skills | Free | 🧪 Unproven |

> [!TIP]
> For video made with code, pick a base, **Remotion** or **HyperFrames**, and try the other skills on top of it.

<details>
<summary><b>Remotion Skills</b>: video with React</summary>

**Rating:** ⭐ Recommended · **Cost:** Free* (paid license for companies above a certain size)

The official skills for Remotion, a React video framework.

**What it does:** teaches the agent to create projects, animate, make captions and animated maps, open the preview, render and look up the current documentation.

**When to use:** in any Remotion project. If in doubt, start with `/remotion-best-practices`.

> [!NOTE]
> Use is free, but the repository declares no license, so the text cannot be copied. Remotion itself is free for individuals and small teams; companies above a certain size pay for a license.

**Install**

```bash
npx skills add remotion-dev/skills
# or, inside a Remotion project:
npx remotion skills add
```

**Repository:** [remotion-dev/skills](https://github.com/remotion-dev/skills)

</details>

<details>
<summary><b>HyperFrames</b>: video with HTML</summary>

**Rating:** ⭐ Recommended · **Cost:** Free* (ready-made templates and copying a reference video need a paid account)

HeyGen's framework that turns HTML, CSS and animations into MP4. It is the alternative to Remotion with no charge for companies.

**What it does:** the skills teach the agent to plan, compose, animate (GSAP, Lottie, Three.js and others), check and render. Extras cover narration, transcription, background removal and website → video.

**When to use:** as the base for videos made with code.

**Requirements:** Node 22+ and FFmpeg

> [!NOTE]
> Rendering, checking and measuring are free and local. Downloading ready-made templates and copying a reference video need a paid account.

**Install** (use with `/hyperframes`)

```bash
npx skills add heygen-com/hyperframes
```

**Repository:** [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) · Apache-2.0

</details>

<details>
<summary><b>Lemo-Opuscar</b>: short films made only with code</summary>

**Rating:** 🧪 Unproven · **Cost:** Free, no paid services · **Works with:** Claude Code (plugin); in other agents, copy `plugin/skills/lemo-opuscar/` into the skills folder

The agent directs, draws, scores, mixes and renders a whole short film in code, in dozens of film styles.

**What it does:** styles include oil painting, watercolor, ukiyo-e, satellite briefing, exploded product view, documentary and others. Every frame is drawn with Canvas and WebGL, the original score uses a free sample library and the narration uses a local voice. It uses no video generation model and no stock images. The "Evidence Films" styles work with real material, with every number measured or sourced.

**When to use:** for short films, music clips, documentary or data videos with a striking look. Ask for the film and name the style, or type `/lemo-opuscar:lemo-opuscar` on its own to open a guided menu. You can adapt a style to your brand (saved in `~/lemo-my-styles/`).

**Requirements:** Node 20+, FFmpeg and Python 3.11+ (or uv)

> [!WARNING]
> - The styles were calibrated for Claude Opus 5.5 and may come out differently with other models.
> - It does not edit or convert videos you already have.
> - On first use it downloads the library to `~/lemo-opuscar`.

**Install** (Claude Code)

```bash
claude plugin marketplace add lemomo-ai/lemo-opuscar
claude plugin install lemo-opuscar@lemolab
```

**Repository:** [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) · MIT

</details>

<details>
<summary><b>FFmpeg Skill</b>: local editing with FFmpeg</summary>

**Rating:** 🧪 Unproven · **Cost:** Free and local, no API key or account · **Works with:** Claude Code, Cursor, Codex

A local FFmpeg video editor that analyzes, edits and checks the result.

**What it does:** cuts, animated captions (including karaoke style) and formats for Shorts, Reels and similar.

**When to use:** for video and audio editing or conversion without the cloud.

**Install**

```bash
npx ffmpeg-skill
npx ffmpeg-skill doctor   # checks FFmpeg
```

**Repository:** [kajisho5/ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) · MIT

</details>

<details>
<summary><b>Claude Shorts</b>: clips from long videos</summary>

**Rating:** 🧪 Unproven · **Cost:** Free* (renders with Remotion, so the same license rule for companies applies)

Turns long videos into vertical shorts.

**What it does:** transcribes, scores the best segments (hook, coherence, emotion, value, payoff), asks which ones you want and exports them with animated captions for YouTube Shorts, TikTok or Reels.

**When to use:** to cut clips from podcasts, talks and livestreams. For a comparison with YouTube Clipper, see [Pick one, not both](#pick-one-not-both).

**Requirements:** FFmpeg, Python 3.10+, Node 18+. An NVIDIA GPU is recommended. On Windows, WSL only.

**Install** (use with `/shorts`)

```bash
git clone https://github.com/AgriciDaniel/claude-shorts.git
cd claude-shorts
bash setup.sh
bash install.sh
```

**Repository:** [AgriciDaniel/claude-shorts](https://github.com/AgriciDaniel/claude-shorts) · MIT

</details>

<details>
<summary><b>explainroo</b>: narrated explainer videos</summary>

**Rating:** 🧪 Unproven · **Cost:** Free and local (ElevenLabs voices, AI clips and automatic publishing are paid and optional)

The agent writes the script and the scenes, and explainroo renders a narrated explainer video as MP4.

**What it does:** the voice (Kokoro) and word timing (Whisper) run on your computer. It has several visual styles, sizes for each social network, captions and product demos with a cursor.

**When to use:** for tutorials, technical explanations, product demos and short narrated videos.

**Requirements:** tested on Linux. Mac and Windows have had less testing.

**Install:** tell the agent:

> use explainroo: run `npx --yes explainroo docs` and follow what it shows

**Repository:** [vincentsch/explainroo](https://github.com/vincentsch/explainroo) · MIT

</details>

<details>
<summary><b>Ghost Editor</b>: talking-head reels (Mac)</summary>

**Rating:** 🧪 Unproven · **Cost:** Free* · **Works with:** Mac with Apple Silicon only

Turns raw recordings of you talking to the camera into vertical reels.

**What it does:** captions that do not cover your face, B-roll and motion graphics. You pick a one-word style (clean, pop, cinematic, kinetic...). It runs on top of HyperFrames.

**When to use:** for talking-head reels on Instagram, TikTok or Shorts.

**Requirements:** a Mac with Apple Silicon (not tested on Linux) and about 4 GB of free space

> [!NOTE]
> The code is free. Narration in one of the styles uses a paid service. The B-roll check uses a Gemini key on the free tier, and the frames are sent to Google.

**Install**

```bash
git clone https://github.com/kurbaitaev/ghost-editor ~/.claude/skills/ghost-editor
bash ~/.claude/skills/ghost-editor/scripts/doctor.sh
```

**Repository:** [kurbaitaev/ghost-editor](https://github.com/kurbaitaev/ghost-editor) · MIT

</details>

<details>
<summary><b>motion-video-kit</b>: commercials for businesses</summary>

**Rating:** 🧪 Unproven · **Cost:** Free (paid model-generated assets are optional)

"Launch video" style commercials for real businesses.

**What it does:** combines AI images, HTML/GSAP motion and Three.js, with an independent critique loop, quality rules and sound design. AI images must be labeled.

**When to use:** for promotional and corporate videos.

**Requirements:** FFmpeg. Optional: Node 22+ and HyperFrames.

**Install**

```bash
git clone https://github.com/echris6/motion-video-kit.git
cp -r motion-video-kit/business-motion-film ~/.claude/skills/
```

**Repository:** [echris6/motion-video-kit](https://github.com/echris6/motion-video-kit) · MIT

</details>

<details>
<summary><b>Motion Skills</b>: packs by type of video</summary>

**Rating:** 🧪 Unproven · **Cost:** Mostly free

Video packs organized by audience.

**What it does:** packs for TikTok/Reels, YouTube, e-commerce, ads, data animation, explainers, motion design, kinetic typography, WebGL and others.

**When to use:** when you want a ready-made pack for a specific kind of video. Install only what you need.

> [!NOTE]
> Packs that depend on a paid service are not free: talking avatar, model-generated illustration and AI music.

**Install**

```bash
npx skills add iart-ai/<pack>
# example:
npx skills add iart-ai/data-animation-skills
```

**Repository:** [iart-ai/motion-skills](https://github.com/iart-ai/motion-skills) · MIT

</details>

<details>
<summary><b>Awesome Claude Video Skills</b>: index of video skills</summary>

**Rating:** 🧪 Unproven · **Cost:** Free

An index of open-source video skills and kits for agents, with a test ranking that compares the results.

**When to use:** to discover and compare video skills. It installs nothing. Of its 641 entries, 118 depend on a paid service.

**Repository:** [zhuyansen/awesome-claude-video-skills](https://github.com/zhuyansen/awesome-claude-video-skills)

</details>

[↑ Back to top](#contents)

## YouTube

| Skill | What it does | Cost | Rating |
|---|---|---|---|
| [Claude Video](https://github.com/bradautomates/claude-video) | The agent watches any video: frames and transcript | Free* | ⭐ Recommended |
| [Baoyu YouTube Transcript](https://github.com/JimLiu/baoyu-skills) | Transcript in full sentences, with chapters and speakers | Free | ⭐ Recommended |
| [YouTube Clipper](https://github.com/op7418/Youtube-clipper-skill) | Captioned clips from long videos | Free | 🧪 Unproven |
| [YouTube Agent Skill](https://github.com/Jakeschincariol/youtube-agent-skill) | Script, title, retention and more for your channel | Free | 🧪 Unproven |

> [!TIP]
> - **Understanding videos:** use **Baoyu YouTube Transcript** when only the speech matters, because it is cheaper. Use **Claude Video** when the visuals matter (editing, thumbnail, what is on screen).
> - **Video ideas:** [last30days](#productivity) researches what people are saying about a topic. The YouTube sources need extra setup.
> - **Clips for Shorts:** see also [Claude Shorts](#video), in the Video section.

<details>
<summary><b>Claude Video</b>: the agent watches any video</summary>

**Rating:** ⭐ Recommended · **Cost:** Free* (Whisper API transcription is paid; local Whisper is free) · **Works with:** Claude Code, claude.ai, Codex, Cursor, Copilot, Gemini CLI and more than 50 agents

Lets the agent watch a video: it downloads it, extracts frames, transcribes it and hands everything to Claude to analyze.

**What it does:**
- **Input:** a link (YouTube, Loom, TikTok, X, Instagram and hundreds of other sites supported by `yt-dlp`) or a local file (`.mp4`, `.mov`, `.mkv`, `.webm`).
- **Speech:** first fetches the video's own subtitles. When there are none, it transcribes the audio with Whisper.
- **Image:** extracts frames with FFmpeg, adjusting the rate and number of frames to the length so the context does not overflow.

**When to use:** to analyze a competitor's video (pacing, editing, what is on screen), review your own before publishing, understand a video tutorial or investigate a bug from a screen recording. Example: `/watch` followed by the link and your question.

**Adoption:** about 19.8k stars and 18.8k installs. Updated often.

**Requirements:** Python, FFmpeg and `yt-dlp`. On a Mac with Homebrew it installs the last two by itself; on Linux and Windows it shows the commands. A Whisper API key is needed only if the video has no subtitles and you do not use local Whisper.

> [!WARNING]
> - Each frame is an image sent to the model. Long videos use much more of your plan than a transcript does.
> - It does not log in to anything: public links and local files only.
> - Local Whisper downloads packages and models from external sources (PyPI, Hugging Face) during installation.
> - On claude.ai it needs code execution turned on, because it runs FFmpeg and `yt-dlp`.

**Install** (Claude Code)

```
/plugin marketplace add bradautomates/claude-video
/plugin install watch@claude-video
```

Other agents:

```bash
npx skills add bradautomates/claude-video -g
```

On claude.ai: download `watch.skill` from the repository's releases page and upload it as a skill.

**Repository:** [bradautomates/claude-video](https://github.com/bradautomates/claude-video) · MIT

</details>

<details>
<summary><b>Baoyu YouTube Transcript</b>: clean YouTube transcripts</summary>

**Rating:** ⭐ Recommended · **Cost:** Free, no API key · **Works with:** Claude Code, Codex, Cursor and others

Downloads YouTube transcripts already organized into full sentences, with chapters, speakers and the cover image.

**What it does:**
- **Input:** a full link, `youtu.be`, Shorts, an embed link or just the video ID.
- **Subtitles:** downloads manual or automatic ones, in several languages by priority order, with an option to translate.
- **Cleanup:** joins the word-by-word fragments YouTube returns into full sentences, spreading the timestamps correctly.
- **Extras:** chapters, speaker identification and the video's cover image.
- **Cache:** keeps the raw data so it can reformat quickly later.

**When to use:** to summarize a video, pull quotes, study a competitor's structure, turn a lecture into notes or feed the text to other skills.

**Evidence:** about 23k installs. Quality score of 89% on Tessl and low risk in the Snyk scan.

**Pairs well with:** [Obsidian Skills](#productivity), to save the transcript as a note in your vault, and [Humanizer](#productivity), to rewrite the parts you reuse.

> [!WARNING]
> - **Cookies:** ClawHub flagged the skill as suspicious because of an optional variable, `YOUTUBE_TRANSCRIPT_COOKIES_FROM_BROWSER`, which passes your browser cookies to `yt-dlp`. Do not use that option.
> - **Large pack:** it is part of `baoyu-skills`, which has many other skills. Install only this one, with `--skill`.
> - **Untrusted content:** the transcript is text written by whoever uploaded the video. If it "tells" the agent to do something, the agent should not obey.

**Install**

```bash
npx skills add JimLiu/baoyu-skills --skill baoyu-youtube-transcript
```

**Repository:** [JimLiu/baoyu-skills](https://github.com/JimLiu/baoyu-skills) · MIT

</details>

<details>
<summary><b>YouTube Clipper</b>: captioned clips from long videos</summary>

**Rating:** 🧪 Unproven · **Cost:** Free and local · **Works with:** Claude Code, Cursor, Codex, Copilot and others

Turns a long YouTube video into captioned clips, ready for Shorts, Reels and TikTok.

**What it does:** downloads the video and its subtitles, has the AI split it into chapters a few minutes long and lets you choose the segments. It then cuts them, translates the subtitles into a bilingual version, burns them into the video and writes a summary for social media. For each chapter you get the raw cut, the captioned version, the `.srt` file and the Markdown summary.

**When to use:** to cut clips from podcasts, interviews and long lectures.

**Adoption:** about 5k installs and 2.4k stars.

**Requirements:** Python, `yt-dlp` and FFmpeg. The manual installer also installs `pysrt` and `python-dotenv`.

> [!WARNING]
> - **Built for a Chinese audience:** the instructions are in Chinese, the bilingual subtitles are Chinese–English and the summaries target Xiaohongshu, Douyin and WeChat. For Portuguese-language content, [Claude Shorts](#video) tends to work better.
> - **Rights:** only clip videos you have the right to use.
> - **Copies:** other repositories redistribute versions of it. Install from `op7418`.
> - **No updates:** the repository has not changed since it was published on January 22, 2026.

**Install**

```bash
npx skills add https://github.com/op7418/Youtube-clipper-skill
```

Manual installation:

```bash
git clone https://github.com/op7418/Youtube-clipper-skill.git
cd Youtube-clipper-skill
bash install_as_skill.sh
```

**Repository:** [op7418/Youtube-clipper-skill](https://github.com/op7418/Youtube-clipper-skill) · MIT

</details>

<details>
<summary><b>YouTube Agent Skill</b>: script, title and retention for a channel</summary>

**Rating:** 🧪 Unproven · **Cost:** Free, no API key or account · **Works with:** Claude Code, Codex and claude.ai (without the scripts)

Eleven skills to run a YouTube channel: script, title and thumbnail, editing, retention, Shorts and audit.

**Commands:**

| Command | What it does |
|---|---|
| `/yt-script` | Turns an idea into a script: 5 scored hooks from 21 formulas, and the spoken script with retention points marked |
| `/yt-package` | Writes and reviews title and thumbnail as a pair: truncated titles, repeated words and vague terms |
| `/yt-retention` | Reads the retention CSV from YouTube Studio and points to the biggest drop-off and a single change to fix it. With the subtitles (`.srt`), it shows the line spoken at each drop. |
| `/yt-edit` | Builds a timestamped cut list from the transcript: silences, filler words and retakes |
| `/yt-chapters` | Chapters from the transcript, checked against YouTube's rules so they show up |
| `/yt-viral` | What is working in your niche, ranked by how far each video beat its own channel's average |
| `/yt-audit` | Full channel audit, ending in **one** priority fix |

It also has skills for Shorts, weekly planning and replies to comments. All of them read a file with your way of speaking (`~/.claude/youtube/voice.md`). To create it, send Claude three of your videos and ask it to write the file.

**When to use:** if you have or plan to have a channel and want focused tools that check their own output with scripts.

> [!NOTE]
> - **It publishes nothing** and never logs in to your account. Every skill ends with a block to copy and the question "publish or change?".
> - **It does not invent numbers.** If data is missing, it asks you.
> - **Scores are heuristics:** the hook score is a text heuristic, not a performance prediction.
> - The six scripts are plain Python with no dependencies.

> [!WARNING]
> - **New repository,** published in a single commit with no history, hence the 🧪 rating.
> - **Dependencies between skills:** `yt-retention` and `yt-chapters` use code from `yt-edit`, so install the whole pack.
> - **Audit:** Gen Agent Trust Hub flagged medium risk in `yt-retention`, because the script imports code from another folder and the CSV and subtitles enter the context unfiltered. The script itself does not access the network.

**Install**

```bash
git clone https://github.com/Jakeschincariol/youtube-agent-skill.git
cp -r youtube-agent-skill/skills/yt-* ~/.claude/skills/
```

Or as a plugin in Claude Code:

```
/plugin marketplace add Jakeschincariol/youtube-agent-skill
/plugin install youtube-agent
```

Then open a new Claude Code session.

**Repository:** [Jakeschincariol/youtube-agent-skill](https://github.com/Jakeschincariol/youtube-agent-skill) · MIT

</details>

[↑ Back to top](#contents)

## Audio

| Skill | What it does | Cost | Rating |
|---|---|---|---|
| [Earshot](https://github.com/Leonxlnx/earshot) | Sound effects from text | Free | 🧪 Unproven |
| [Real SFX](https://github.com/Leonxlnx/earshot) | Realistic soundtracks | Free | 🧪 Unproven |

<details>
<summary><b>Earshot</b>: sound effects from text</summary>

**Rating:** 🧪 Unproven · **Cost:** Free and local, CPU only

Gives the agent "ears": it creates sound effects from text and describes audio files.

**What it does:** uses a catalog of 922 sounds (many learned from public-domain recordings), builds sounds that are missing and describes any audio file. It has ready-made sets for UI, games and film. The sounds it generates are yours, including for commercial use.

**When to use:** when a website, app, game or video needs sound effects, or for the agent to assess a piece of audio.

> [!WARNING]
> - Sound quality was judged only by the author, without a blind test.
> - To "listen" to files, it downloads about 1.1 GB of models.
> - Install from GitHub: `earshot` on PyPI is a different project.

**Install**

```bash
pip install "earshot @ git+https://github.com/Leonxlnx/earshot"
npx skills add Leonxlnx/earshot
```

**Repository:** [Leonxlnx/earshot](https://github.com/Leonxlnx/earshot) · MIT

</details>

<details>
<summary><b>Real SFX (real-sound)</b>: realistic soundtracks</summary>

**Rating:** 🧪 Unproven · **Cost:** Free

Realistic soundtracks for videos made with code, built from real licensed recordings. It ships inside Earshot.

**What it does:** search with license checks, music editing, mixing, mastering, credits and merging with the video.

**When to use:** to give motion and explainer videos professional sound.

**Install:** included with `npx skills add Leonxlnx/earshot`.

**Repository:** [Leonxlnx/earshot](https://github.com/Leonxlnx/earshot) (`skills/real-sound`) · MIT

</details>

[↑ Back to top](#contents)

## Productivity

| Skill | What it does | Cost | Rating |
|---|---|---|---|
| [Humanizer](https://github.com/blader/humanizer) | Removes the "AI feel" from text | Free | ⭐ Recommended |
| [Obsidian Skills](https://github.com/kepano/obsidian-skills) | The agent reads and writes in your Obsidian vault | Free | ⭐ Recommended |
| [Document skills](https://github.com/anthropics/skills) | Read and create real PDF, Word, PowerPoint and Excel files | Free | ⭐ Recommended |
| [teach](https://github.com/mattpocock/skills) | The agent teaches you a topic over several sessions | Free | ✅ Situational |
| [last30days](https://github.com/mvanhorn/last30days-skill) | What people said about a topic in the last 30 days | Free* | ✅ Situational |

<details>
<summary><b>Humanizer</b>: removes the "AI feel" from text</summary>

**Rating:** ⭐ Recommended · **Cost:** Free · **Works with:** Claude Code, Codex, OpenCode, claude.ai and Claude Desktop (by uploading the repository ZIP as a skill in Settings) and others

Rewrites AI-sounding text so it reads as written by a person, without changing the content or inventing anything.

**What it does:** looks for about 25 typical patterns of AI-generated text, based on Wikipedia's "Signs of AI writing" guide (such as empty punchlines, forced lists of three and "it's not X, it's Y"), flags the strongest ones first and then reviews its own rewrite. **Voice calibration:** paste 2 or 3 paragraphs you wrote and it imitates your style.

**When to use:** for emails, posts, articles, documentation or any AI-drafted text that will go out under your name. Example: `/humanizer` followed by the text, or *"use the humanizer skill to rewrite this email"*.

> [!NOTE]
> It improves style, but it does not guarantee the text will pass AI detectors and it does not replace your own review of the content.

**Install** (Claude Code; needs Claude Code 2.1.142+, and the command becomes `/humanizer:humanizer`)

```
/plugin marketplace add blader/humanizer
/plugin install humanizer@humanizer
```

Alternative:

```bash
npx skills add blader/humanizer --global
```

**Repository:** [blader/humanizer](https://github.com/blader/humanizer) · MIT

</details>

<details>
<summary><b>Obsidian Skills</b>: the agent works in your Obsidian vault</summary>

**Rating:** ⭐ Recommended · **Cost:** Free · **Works with:** Claude Code, Codex, OpenCode, Cursor, Gemini CLI, Copilot and others

Teaches the agent to work in your Obsidian vault properly instead of treating everything as plain Markdown.

**Skills included:**

| Skill | What it does |
|---|---|
| `obsidian-markdown` | Writes notes with wikilinks (`[[note]]`), embeds, callouts and properties |
| `obsidian-bases` | Creates and edits Bases (`.base`) with views, filters, formulas and summaries |
| `json-canvas` | Creates and edits Canvas files (`.canvas`), such as mind maps built from your notes |
| `obsidian-cli` | Uses the Obsidian CLI to search and change the vault |
| `defuddle` | Turns web pages into clean Markdown (no ads or menus) before saving, using fewer tokens |

**When to use:** if you use Obsidian as a second brain and want the agent to create, organize and link notes, or save research straight into the vault.

> [!NOTE]
> The Markdown, Bases and Canvas skills work in any agent that reads and writes files in the vault. The CLI skill needs the Obsidian CLI turned on in settings. Defuddle is a separate tool, installed on its own.

**Install** (Claude Code)

```bash
claude plugin marketplace add obsidianmd/obsidian-skills
claude plugin install obsidian@obsidian-skills
```

Alternative:

```bash
npx skills add https://github.com/kepano/obsidian-skills
```

**Repository:** [kepano/obsidian-skills](https://github.com/kepano/obsidian-skills) · MIT

</details>

<details>
<summary><b>Document skills: PDF, Word, PowerPoint and Excel</b>: real office files</summary>

**Rating:** ⭐ Recommended · **Cost:** Free · **Works with:** Claude Code, claude.ai (already included in paid plans) and the API

The official skills Anthropic itself uses behind the scenes for Claude to create and edit documents.

**What it does:** teaches the agent to work with real files instead of improvising:

| Skill | Use |
|---|---|
| `pdf` | Extract text, tables and form fields, fill in forms, merge and split PDFs |
| `docx` | Create and edit Word documents, including comments and tracked changes |
| `pptx` | Create and edit presentations, including from a template |
| `xlsx` | Create and edit spreadsheets with formulas and formatting |

**When to use:** whenever the agent needs to read data from a document without inventing anything, or deliver a real file. Example: *"use the PDF skill to extract the form fields in contracts/proposal.pdf"*.

> [!NOTE]
> They are **source-available, not open source**: you can use and study them, but you cannot copy and redistribute them freely. Anthropic notes that behavior in Claude may differ from what is in these files.

> [!WARNING]
> - The marketplace has two plugins, `document-skills` and `example-skills`, and both install the same full list of skills. Install only one, or the skills show up twice and waste context.
> - On claude.ai they are already included in paid plans, so there is nothing to install.

**Install** (Claude Code)

```
/plugin marketplace add anthropics/skills
/plugin install document-skills@anthropic-agent-skills
```

**Repository:** [anthropics/skills](https://github.com/anthropics/skills) (`skills/pdf`, `skills/docx`, `skills/pptx`, `skills/xlsx`) · Source-available

</details>

<details>
<summary><b>teach (Matt Pocock)</b>: learn a topic over several sessions</summary>

**Rating:** ✅ Situational · **Cost:** Free · **Works with:** Claude Code, Codex and others

The agent becomes your tutor for a topic you want to learn over several weeks.

**What it does:** creates a "teaching space" in the folder where you ran the command, with your goal, a record of what you have already learned, and materials. Each session it picks the next lesson at the right level: hard enough to take effort, but not so far ahead that you cannot follow. The aim is lasting retention of what you learn.

**When to use:** to learn something properly over time (a language, a framework, an architecture concept). For a one-off question, just ask in your current session.

> [!NOTE]
> It only runs when you type `/teach`. The files stay in the folder where you ran the command, so use a separate folder for each topic. Do not confuse it with `/impeccable teach`, which only sets up design context.

**Install**

```bash
npx skills@latest add mattpocock/skills --skill=teach
```

**Repository:** [mattpocock/skills](https://github.com/mattpocock/skills) · MIT

</details>

<details>
<summary><b>last30days</b>: what people said about a topic lately</summary>

**Rating:** ✅ Situational · **Cost:** Free* (some sources need paid API keys) · **Works with:** Claude Code, Codex, Gemini CLI, Cursor and others

Researches what people posted about a topic in the last 30 days, ranked by real engagement.

**What it does:** searches Reddit, X, YouTube, Hacker News, GitHub, Polymarket and other sources and ranks results by upvotes, likes and bets instead of editorial curation. It delivers a summary with the patterns found, the sources cited and, when it makes sense, a ready-made prompt based on what is working right now.

**When to use:** to find prompt techniques that are working in a tool, see what the community thinks of a new product, follow trends, find video ideas or compare options. Examples:
- `/last30days how people are using Remotion with Claude Code`
- `/last30 Claude Code vs Codex`: runs three searches in parallel and returns a comparison table with a verdict

> [!WARNING]
> Quality depends on what circulates on social networks. It is good for "what people are saying", not for verified facts. Check the sources before acting.

> [!NOTE]
> Reddit, Hacker News, Polymarket and GitHub work without setup. X, YouTube, TikTok and other sources need extra setup, which may involve paid API keys.

**Install** (Claude Code; then run `/last30days` once so the setup assistant can unlock more sources)

```
/plugin marketplace add mvanhorn/last30days-skill
/plugin install last30days@last30days-skill
```

**Repository:** [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill)

</details>

[↑ Back to top](#contents)

## Marketing

| Skill | What it does | Cost | Rating |
|---|---|---|---|
| [Corey Haines Marketing Skills](https://github.com/coreyhaines31/marketingskills) | A pack of dozens of marketing skills | Free | ⭐ Recommended |
| [Marketing Psychology](https://github.com/coreyhaines31/marketingskills) | Psychology and biases applied to marketing | Free | ⭐ Recommended |

<details>
<summary><b>Corey Haines Marketing Skills</b>: dozens of marketing skills</summary>

**Rating:** ⭐ Recommended · **Cost:** Free · **Works with:** Claude Code, Codex, Cursor, Windsurf and others

Dozens of professional-grade marketing skills focused on SaaS and digital products. Install only the ones you need.

**Main skills:**

| Area | Skills |
|---|---|
| 🏁 **Start here** | `product-marketing-context`: records audience, positioning and differentiators for the other skills to use |
| ✍️ Copy | `copywriting` · `copy-editing` |
| 📈 Conversion | `page-cro` · `form-cro` · `popup-cro` · `paywall-upgrade-cro` |
| 🔍 SEO | `seo-audit` · `programmatic-seo` · `ai-seo` (showing up in AI answers) |
| 📅 Content | `content-strategy` · `social-content` (LinkedIn, X and Instagram) |
| 🚀 Strategy | `pricing-strategy` · `launch-strategy` · `competitor-alternatives` |
| 📊 Data | `analytics-tracking` · `ab-test-setup` (event plan, GA4, A/B tests) |
| 🤝 Other | `cold-email` · `churn-prevention` · `marketing-ideas` · `marketing-psychology` |

**When to use:** when you need to market your product without a dedicated team, or want the agent to follow good practice instead of giving generic advice.

> [!NOTE]
> The pack grows fast (already more than 60 skills), so check its README for the current list. The README promotes the author's paid courses and services, but the skills themselves are free.

**Install** (the installer asks which skills you want)

```bash
npx skills add coreyhaines31/marketingskills
# or a specific one:
npx skills add coreyhaines31/marketingskills --skill <name>
```

**Repository:** [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills)

</details>

<details>
<summary><b>Marketing Psychology</b>: psychology and biases for marketing</summary>

**Rating:** ⭐ Recommended · **Cost:** Free · **Works with:** Claude Code, Codex, Cursor and others

More than 70 mental models and behavioral science principles applied to marketing. Part of the Corey Haines Marketing Skills pack.

**What it does:** covers thinking models (first principles, jobs to be done, inversion), buyer psychology (social proof, loss aversion, anchoring), persuasion techniques (reciprocity, commitment, authority, scarcity) and pricing psychology (prices ending in .99, discounts as a percentage or an amount). For each case it identifies which models apply, explains the psychology behind them, suggests concrete applications and shows how to use them ethically.

**When to use:** when writing copy, building sales pages, setting prices or working out why customers buy or not. For a page, use it with `page-cro`; for pricing, with `pricing-strategy`; for copy, with `copywriting`.

**Evidence:** in a Tessl evaluation, it raised the agent's success rate by about 1.2x.

**Install** (without `--skill` you can pick other skills from the pack)

```bash
npx skills add https://github.com/coreyhaines31/marketingskills --skill marketing-psychology
```

**Repository:** [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills)

</details>

[↑ Back to top](#contents)

## Complete kits

| Skill | What it does | Cost | Rating |
|---|---|---|---|
| [ECC](https://github.com/affaan-m/ECC) | A complete agent system | Free | ⭐ Recommended |

<details>
<summary><b>ECC (Everything Claude Code)</b>: a complete agent system</summary>

**Rating:** ⭐ Recommended · **Cost:** Free (not made by Anthropic) · **Works with:** Claude Code, Codex, Cursor, OpenCode, Gemini, Zed, GitHub Copilot and others

Turns Claude Code into a complete, opinionated agent system, much larger in scope than a single skill.

**What it does:** hundreds of skills, dozens of subagents (planner, architect, code and security reviewers, build resolver and others), hooks, rules and MCPs. It includes memory across sessions, continuous learning, token optimization, evals and security scanning with AgentShield.

**When to use:** when you want to adopt a full environment. It is large, so read the Shorthand and Longform guides first. It has its own memory, so skip claude-mem.

> [!WARNING]
> Install it only with the commands below. Adding a manual installation on top causes conflicts.

**Install** (Claude Code)

```
/plugin marketplace add https://github.com/affaan-m/ECC
/plugin install ecc@ecc
```

**Repository:** [affaan-m/ECC](https://github.com/affaan-m/ECC) · MIT

</details>

[↑ Back to top](#contents)

## Installing skills

Each entry has the right command for that skill. Commands come in three formats:

| Format | Where it works | Example |
|---|---|---|
| `npx skills add` | Claude Code, Codex, Cursor and dozens of other agents. Needs Node.js. | `npx skills add pbakaus/impeccable` |
| `/plugin` | Claude Code only. Besides skills, it can add commands and hooks. | `/plugin install superpowers@claude-plugins-official` |
| `git clone` | Any agent that reads a skills folder. You copy the folder by hand, as the entry explains. | see the entry |

- **This project or all projects:** `npx skills add` installs into the current project. With `-g` (or `--global`), the skill applies to all your projects.
- **One skill from a large pack:** add `--skill <name>`, as in `npx skills add mattpocock/skills --skill=grill-me`. Without it, the installer asks which ones you want.
- **Using a skill:** ask for the task as usual or call the skill by name with `/skill-name`. If the agent does not find it, start a new session.

| | Installed with `npx skills` | Installed as a Claude Code plugin |
|---|---|---|
| List | `npx skills list` | `claude plugin list` |
| Update | `npx skills update` | `claude plugin update <plugin>` |
| Remove | `npx skills remove <skill>` | `claude plugin uninstall <plugin>` |

> [!WARNING]
> A skill can run commands on your computer. Install only from the repository named in the entry and read its warnings first.

## How this list is maintained

Every Monday at 06:07 Brasília time (09:07 UTC), a bot looks for new skills on [skills.sh](https://skills.sh) and GitHub. A candidate moves forward only if it meets all of these:

- **Adoption:** at least 1,000 GitHub stars and 10,000 installs on skills.sh. Skills from trusted organizations need at least 1,000 installs and skip the stars and age checks.
- **Age and activity:** more than three weeks old, with activity in the last 6 months.
- **Originality:** repositories that look like a copy of a better-known one are dropped.
- **Security:** a static scan of the code for signs of malware.
- **Review:** Claude scores the skill with a fixed rubric: it solves a concrete problem, the instructions are specific, installation is documented, it does not duplicate a skill already listed, and it is not just marketing. Only skills with the top score on every criterion pass.

The bot only reads repositories. It never installs or runs anything it finds.

At most three approved skills a week arrive as a pull request, already placed in the right category and with a rating set by the criteria. ⭐ Recommended goes only to skills with at least 50,000 installs, at least 90 days of history, a recognized maintainer and some evidence that they work beyond the author's word. Popular skills that are not on skills.sh cannot have their usage measured, so the pull request lists them separately for manual review.

The bot's code is in [`scripts/`](scripts/) and [`.github/workflows/skills-da-semana.yml`](.github/workflows/skills-da-semana.yml).

## Disclaimer

The skills listed here belong to their authors. Being listed is not an endorsement or a security guarantee. Read each repository before installing anything. Product names and trademarks belong to their owners.
