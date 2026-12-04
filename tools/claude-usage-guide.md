# Claude Usage Guide

*How to set up and use Claude so that you get more out of the plan you have. The Leverage Point Co*

**Last verified:** 2026-11-06 (the oldest section; most are newer)

## About this guide

A practical guide to Claude in the apps, Cowork, Claude Code and the API. Facts such as models, prices, limits and defaults come from Anthropic's own pages, with links. Where a figure comes from somebody else, the text says so. Claude changes often, so each section shows the day it was last checked, between 6 November and 4 December 2026. If a price or limit matters to you, open the link first.

Made by an industrial engineer who builds data systems for a living. Not affiliated with Anthropic.

**The quick way to use it:** give this file to Claude together with the setup prompt, and Claude tells you which parts matter for you. You get both at systemyxventures.com/tools/claude-guide.html

| Section | What it covers |
| --- | --- |
| Start here | The 10-step setup and the rules that matter most |
| Setup & settings | Instruction layers, templates, settings checklist, Incognito, notes files, Claude Code and CLAUDE.md, scheduled tasks |
| Surfaces | Chat vs Cowork vs Claude Code and the other surfaces, artifacts, cloud vs local, keeping your computer awake, Claude Tag, Duet, Science, Personal Finance |
| Extensions | Core concepts, what each layer costs, connector vs skill vs plugin, connectors, MCP servers, plugins, skills, projects |
| Automation & safety | Built-in automation, Claude Code and API features, third-party tools, security, reliability |
| Models, effort & thinking | Which model and effort to use, effort levels and defaults, thinking per model, token consumption |
| Usage & limits | How limits work, what uses them up, habits per surface, timing, worst habits |
| Benchmarking | Measuring models and settings on your own work with Claude Code |
| Plans & pricing | Plans compared on usage per dollar, Fable access, API token prices, caching and batch |

## Best-practice setup in 10 steps

Set these once, then revisit them when a new model or feature ships.

1. **Choose the plan by usage per dollar.** Plans & pricing compares them and shows which include Fable.
2. **Use different models for different work.**
   - Sonnet 5.5 at Medium for everyday work.
   - Opus 5.5 at Medium for complex, multi-step work.
   - Haiku 5.5 at Low or Medium for quick answers.
   - Fable 5.2 at High only when Opus 5.5 falls short.
3. **Pick effort deliberately.** Each model's recommended effort is marked "Default" in the Effort menu, and lower effort stretches your usage further. Defaults differ between the apps, Claude Code and the API (table in Models, effort & thinking), so set effort explicitly in automation.
4. **Write short account and Cowork instructions once**: role, answer style, the one-chat-one-task rule. They load in every chat or Cowork session; templates are in Setup & settings.
5. **Connect only the connectors you use**, and switch them, web search and Research off in chats that don't need them.
6. **Use Projects for recurring work**, with short instructions and only the files you actively use. Standing context (account and project instructions, project files, CLAUDE.md) loads every turn.
7. **Keep memory on and prune it.** Use Incognito for one-off questions.
8. **Turn repeated procedures into skills** and install plugins for bundled workflows, from trusted sources only.
9. **Use the right surface.** Chat for questions and drafts, Cowork for multi-step work on files and apps, Claude Code for code, scheduled tasks for recurring jobs.
10. **Measure.** Note Settings > Usage before and after typical tasks, so you know what each kind of task really costs.

## The 10 rules that matter most

Every turn resends the whole conversation, so cost grows with context size, not message count. Most rules follow from that.

1. **One task per chat.** Start a new chat when the topic changes.
2. **Be specific up front.** Name the files, scope and expected output; vague asks trigger broad searching.
3. **Batch related questions** into one message, and edit the original prompt instead of sending corrections: a correction adds to context, an edit replaces it.
4. **Escalate the right way.** If Claude had the context but still got it wrong, move up a model. If it cut corners, raise the effort.
5. **Never default to Max effort or the biggest model.**
6. **Don't paste raw logs, whole files or repos.** Filter first.
7. **Ask for targeted fixes**, not full redos.
8. **Don't change tools or system prompts mid-session** in Claude Code or the API; it breaks the prompt cache (for effort, see Models › Effort levels).
9. **Watch background work.** Scheduled tasks, loops and agents all use your limits.
10. **Use agentic modes only when needed.** Cowork and Research cost far more than a chat answer to a quick question.

## Setup & settings

Last verified 6 November 2026. How to set up instructions, settings, files and Claude Code so Claude adapts to you with the least standing context. Which surface to use is in Surfaces.

### Core principles

1. **Always-loaded text must earn its place.** Account instructions are sent with every chat, so keep them short and universal.
2. **Load specialised context only when needed.** Workstream context goes in Projects; repeatable procedures go in Skills.
3. **One chat = one task.** Mixed-topic chats carry irrelevant context into every message.
4. **Only enable what you use.** Every tool or connector adds overhead.
5. **Prefer plain-text formats.** Markdown is compact, structured and needs no conversion.

### Instruction layers: where things belong

| Layer | Loads | Put here | Keep out |
| --- | --- | --- | --- |
| Account: Instructions for Claude | Start of every chat and Cowork session, resent every turn | Role, response style, universal habits | Project detail, schemas, long examples |
| Cowork: global instructions | Start of every Cowork session, resent every turn | Agentic rules: folder use, output locations, confirm before destructive actions | Chat-only preferences |
| Project instructions + files | Chats and Cowork sessions in that project | Workstream context, reference files | General preferences |
| Skills | Only when a task matches | Repeatable procedures, checklists, house formats | Anything needed in every chat |
| Memory | When relevant to the chat; not in Incognito or local Cowork sessions | Short, stable facts | Long notes or documents |
| CLAUDE.md | Start of every Claude Code session, resent every turn | Commands, conventions, gotchas, boundaries | Anything the code already shows |

Rule of thumb: if a line matters in fewer than half your chats, it doesn't belong in account instructions.

### Writing instructions well

- **Be specific and checkable.** "Confirm assumptions before long replies" works; "be helpful" does nothing.
- **State the reason behind a rule.** Intent helps Claude apply it sensibly in edge cases.
- **Apply the removal test.** If deleting a line wouldn't change Claude's behaviour, cut it.
- **One example beats many rules**, but put examples in a Project or Skill, not account instructions.
- **Don't repeat rules across layers.** Duplicates cost tokens and can conflict. Account instructions also load in Cowork, so the Cowork field holds only Cowork-specific rules.

### Account and Cowork instructions

| Field | Put in | Leave out |
| --- | --- | --- |
| Instructions for Claude (account) | Your role, how you like answers (length, tables, no preamble), the one-chat-one-task rule, hard dislikes | Project detail such as table names or schemas |
| Cowork global instructions | Which folders to read and write, where outputs go, file naming, "confirm before overwriting or deleting", "run a quick check before a big job", how to report back when done | Anything already in account instructions; chat-only preferences |

**Paste-ready templates** (edit to taste). Instructions for Claude:

```
Role: [one line: what you do and the tools you use].
Be concise. Don't guess: verify, or say you're unsure. I act on answers, so a wrong answer is worse than none.
One chat = one task, to keep context small. If the topic shifts to unrelated work, flag it in one line and offer a handoff for a new chat: self-contained prompt, model, effort, surface, connectors and folders. Skip for follow-ups or sub-steps. "Continue here" = proceed without asking again.
```

Cowork global instructions (older layout; in the new Claude experience they are part of Instructions for Claude, so add these lines there):

```
Read from [folder]; write outputs to [folder], named [convention]. Check files and data before answering.
Confirm before overwriting, deleting or sending anything. Run a quick check before a big job.
When done, report what changed, where the outputs are and anything you couldn't verify.
```

### Keeping each chat to one task

- **Put the rule in always-loaded instructions** (account). Skills load only when a request matches them, so they can't catch topic drift; a "handoff" skill can still write the new-chat brief in a fixed format on demand.
- **Project instructions** work too, if you want the rule only in one project.
- **Claude can only recommend.** It can't open the new chat, switch models or toggle connectors itself.
- **Detection is judgment-based**, so expect occasional misses or false flags; the "skip for follow-ups" line stops nagging.
- **Claude can't see an exact token count**, so it flags topic shifts, not context size. For a long single-topic chat, ask it to "summarise for a fresh chat".

### Model, effort and thinking in the apps

The model menu next to the send button sets the model, the effort level and, where a model offers it, thinking; you can change them at any point in a conversation. Each model's recommended effort is marked "Default", and the apps label the API's XHigh as Extra high. Higher effort uses your limits faster (Models, effort & thinking › Effort levels). Which models offer which controls is in Models, effort & thinking › Thinking. When a new model ships, check its own menu and docs; controls can differ between versions.

### Where each setting lives

Names and locations change; type the setting's name into Settings search if it has moved.

| Setting | Where |
| --- | --- |
| Instructions for Claude | Settings > Your Claude (Settings > Account in the older layout) |
| Cowork global instructions | Part of Instructions for Claude in the new Claude experience; Settings > Cowork > Global instructions in the older layout |
| Memory | Settings > Your Claude (Settings > Memory in the older layout) |
| Capabilities: web search, code execution and file creation, artifacts, chat search, memory generation | Settings > Capabilities |
| Connectors | Customize > Connectors; per chat from the + menu > Connectors |
| Plugins and skills | Customize |
| Design systems | Settings > Capabilities > Manage next to Design systems (or Settings > Design systems if it isn't listed there) |
| Privacy, including model training | Settings > Privacy |
| Extensions / Developer (local tools and MCP servers) | Desktop app only |
| Keep computer awake | Desktop app: keep-awake switches in Settings, on Cowork's Scheduled page and in the Code tab |
| Storage | Desktop app: Settings > Storage (v3.1623.0); also /storage in Cowork and Code |
| Usage | Settings > Usage |
| Import | Desktop app: Settings > Import moves history, skills and local MCP servers from a Claude third-party deployment. Skills upload automatically; local MCP servers start only after you confirm their command and settings, unless device management turned the import on. From v2.42304.0 (15 Oct 2026), where device management turned the import on and no HIPAA restriction applies, it also offers Instructions for Claude and Cowork global instructions ([desktop changelog](https://claude.com/docs/cowork/changelog)) |
| Release channel | Desktop app: choose Stable (default; fewer, more-tested updates) or Latest (a new version about once a day), from 17 November 2026; the release notes give no settings path (help-center release notes) |
| Styles | Chat composer until the style menu is removed; migrated styles are under Customize > Skills |

### Account settings checklist

| Setting | Best practice | Why |
| --- | --- | --- |
| Instructions for Claude (account) | A few universal lines: role, style, habits | Sent with every chat and Cowork session |
| Cowork global instructions | Agentic working rules only | Sent with every Cowork session |
| Styles | Writing style only. Styles are moving to skills: switch on the migrated ones you want in Customize > Skills | Keeps instructions short |
| Memory | Review the stored topics in Settings > Your Claude and delete anything wrong or stale. Tell Claude what to remember or forget (applies from the next conversation), and say what you want remembered at the moment you decide it: "Remember: we chose X because Y" | Stale entries mislead; Claude doesn't reliably infer which decisions matter |
| Memory: sensitive topics | Leave off unless you need it | Not needed for most work |
| Search and reference past chats | On if you continue work across chats | Avoids re-pasting context |
| Generate memory from chats | On for continuity. Turning it and chat search off gives fully fresh chats | Trade-off: continuity vs fresh context |
| Web search | Off in chats that don't need current info | Tools are token-intensive |
| Deep research | Only for real research questions | Runs many searches |
| Code execution and file creation | On | Needed for files, skills and automatic context management in long chats |
| Artifacts | On if you build pages, tools or trackers |  |
| Connectors | Remove unused ones; switch off per chat; one connector per data source | Each adds tool overhead |
| Default design system | Set one if you make decks or designs. Admins may control it | Claude doesn't re-derive a look each time |
| Reflect, Time & focus | Optional: monthly usage recap, break reminders and quiet hours; availability varies by plan |  |
| Settings > Usage | Check periodically | Shows whether your habits work |

### More on specific settings

- **Privacy:** decide deliberately whether your chats may be used for model training, especially if you work with company data.
- **Extensions / Developer** (desktop only): local tools and MCP servers. Keep only the ones you need enabled.
- **Storage** shows the disk space Claude uses and frees it by removing inactive Cowork tasks and Code sessions; a low-disk warning opens it ([desktop changelog](https://claude.com/docs/cowork/changelog)).
- **Styles:** Anthropic is moving styles to skills. Custom styles migrate automatically as skills, off by default: switch them on in Customize > Skills and call one with `/<name>-style` (lowercase, spaces become hyphens, punctuation removed). Concise, Explanatory and Formal will no longer be available, Learning becomes a skill in the marketplace, and the style menu will be removed; no dates are given ([help center](https://support.claude.com/en/articles/10181068-styles-are-moving-to-skills)). Concise instructions make a style unnecessary anyway.
- **Design systems:** ask Claude in a chat to build one from a codebase, a deck or document, or brand assets (logos, colours, type specs); `/design-sync` in Claude Code reads an existing React component library. On Enterprise admins can restrict who publishes or sets it ([set up your design system](https://support.claude.com/en/articles/14604397-set-up-your-design-system-in-claude-design)).

### Incognito chats

- **Not saved** to chat history or memory, and they don't use your existing memory or feed chat search. Use them for one-off questions you don't want influencing later chats.
- **Start one** with the ghost icon at the top right of a new chat; it works only outside projects.
- **On Team and Enterprise,** incognito chats are still retained under the organisation's retention policy and can appear in organisational data exports.

### Notes and reference files

- **Use .md.** Compact, structured, read back exactly, no conversion.
- **Location matters more than format.** A file attached to one chat isn't visible to others. For reuse, put it in Project files, a Cowork folder, or cloud storage reached through a connector.
- **In cloud storage via a connector,** keep notes as plain .md files rather than native document formats, which must be exported to text when read. Test that the connector can create and read .md files first.
- **Keep filenames stable** if you replace files (create new, trash old), so Claude can find the current version by name.
- **Keep notes lean:** one file per topic, pruned regularly rather than appended forever.

### Claude Code setup

- **Install with the native installer** (recommended; npm with Node.js 22+ also works). macOS, Linux and WSL: `curl -fsSL https://claude.ai/install.sh | bash`. Windows PowerShell: `irm https://claude.ai/install.ps1 | iex`; Windows CMD: `curl -fsSL https://claude.ai/install.cmd -o install.cmd && install.cmd && del install.cmd`. The native install auto-updates (Homebrew and WinGet installs don't); the installer can take a specific version or the `stable` channel when you need a fixed version ([setup](https://code.claude.com/docs/en/setup)).
- **Sign in with your Claude account** to use your plan's limits. If `ANTHROPIC_API_KEY` is set, Claude Code uses it once you approve it (always in `-p` mode) and bills the API instead; `unset ANTHROPIC_API_KEY` returns you to your plan, and `/status` shows which is active ([authentication](https://code.claude.com/docs/en/authentication)).
- **Effort:** `/effort` sets it and persists into the next session. The `--effort` flag sets it for one run, and `CLAUDE_CODE_EFFORT_LEVEL` sets it via the environment. Ultracode turns on automatic workflow orchestration at the session's effort level (launching with --effort ultracode also sets xhigh) and uses limits much faster, so leave it off unless needed (dynamic workflows).
- **Context:** keep CLAUDE.md short (below), and use `/clear`, `/compact`, `/usage` and `/context` (see Usage & limits).
- **MCP tools are deferred by default:** only tool names and server instructions load until a tool is used.
- **Plugins sync from your Claude account** into Claude Code (v2.1.273 or later). Set `syncClaudeAiPlugins` to `false` to stop that.
- **Automation and benchmarks:** run headless with `claude -p` and `--output-format json`, set `--model` and `--effort` per run, and use `--strict-mcp-config` so only the MCP servers you name load. `--bare` skips hooks, skills, plugins, MCP servers, auto memory and CLAUDE.md so scripted runs start faster, but it never reads your subscription login (`CLAUDE_CODE_OAUTH_TOKEN`), so it needs `ANTHROPIC_API_KEY` or an `apiKeyHelper` and bills the API. `--max-budget-usd` stops a `-p` run once estimated API spend reaches the cap; the figure is an estimate and can overshoot ([CLI reference](https://code.claude.com/docs/en/cli-reference)).

### CLAUDE.md: what to put in it

`CLAUDE.md` loads at the start of every Claude Code session and is resent every turn. Include only what Claude can't infer from the code and would otherwise get wrong.

**Include:**

- Build, test, lint and run commands
- Conventions that differ from the defaults (skip what a linter already enforces)
- Brief architecture pointers; link to docs rather than pasting them
- Non-obvious gotchas, such as "table X is a view, don't write to it"
- Workflow rules: branch naming, commit format, test before committing
- Boundaries: areas not to touch, and actions that need confirmation (migrations, deletes, production)

**Exclude:**

- Anything the code already shows: folder listings, dependency lists, standard practices
- Long docs or schemas: `@imports` still load at startup, so point to files instead
- Secrets or credentials
- Fast-changing state: current tasks, sprint status
- Personal preferences: use `~/.claude/CLAUDE.md` for all your projects, or `CLAUDE.local.md` for one

**Structure:**

- Keep it under 200 lines ([manage costs](https://code.claude.com/docs/en/costs)), most important rules first
- Move topic- or path-specific rules into `.claude/rules/`, so they load only when relevant
- Run `/init` for a starter file, then trim it
- Review it periodically and remove stale or conflicting lines

### Scheduled tasks

- **New tasks run in the cloud**, even when your computer is asleep or the desktop app is closed; tasks made earlier as local tasks keep running on your computer.
- **They can use** your connectors and files saved to your Claude account. A cloud task can use a connected local folder only while the desktop app is open ([Cowork on web, desktop and mobile](https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile)).
- Remove tasks you no longer need.
- **Tasks Claude creates for you default to "Automatically approve"** where your organisation allows it: runs use tools without asking first and pause only when something looks unsafe (desktop app, 1 October 2026). Check a new task's approval setting before relying on it for anything that writes, sends or deletes. Since 8 October 2026, a tool your organisation marks "ask" makes a scheduled run show the approval prompt and wait, instead of skipping the tool. Since 22 October 2026 (desktop v3.6556.1), MCP tools that their own server marks as needing a person ask only on the in-app card, so a scheduled run carries on without those calls ([desktop changelog](https://claude.com/docs/cowork/changelog)).
- **Projects can have their own scheduled tasks** and memory.
- **Test by running it on demand** before relying on a new task. A scheduled task, an on-demand task and a skill are compared in Automation & safety.

## Surfaces

Last verified 4 December 2026. All surfaces share one usage pool, but agentic surfaces (Cowork, Claude Code) use far more tokens per task than chat. Plan in chat, then hand execution to an agentic surface.

**Chat vs Cowork in one line:** chat is turn-by-turn dialogue; Cowork is a working session where you describe an outcome, step away and come back to finished work, such as formatted documents, organised files or synthesised research. On desktop, web and mobile both start from the same message box, where you pick Chat or Cowork. Claude Code is the same agentic engine with a terminal, built for code.

### Which surface for what

| Surface | Best for | Notes |
| --- | --- | --- |
| Chat (web, desktop, mobile) | Quick questions, thinking something through, drafting you want to steer sentence by sentence, reviewing sensitive material before it goes anywhere, planning a task | Lightest. Runs on Anthropic's servers, so a reply keeps generating if your computer sleeps (unless it uses a local connector). On desktop, "Open in new window" keeps a chat open beside the main window (v2.37337.1) |
| Cowork (web, mobile, desktop on macOS, Windows and Linux beta, Chrome side panel) | Outcome-oriented, multi-step work: real file deliverables, work across your files and several connected apps, repeatable or scheduled work, browser tasks | Same agentic architecture as Claude Code; chains tools and acts, where chat mostly reads and reports |
| Claude Code | Coding and data work, from the terminal, desktop or mobile | Clear between tasks. Desktop Code tab (v2.42304.0, 15 Oct 2026): session rail with a Context card, plan-usage ring under the message box, saved environments and nested sessions; not yet on third-party deployments |
| Claude in Chrome | Browsing and acting on websites, with saved shortcuts and workflows you can re-run | Pro and up; Chrome only, and needs Chrome open. Cowork also has a built-in browser in the desktop app; pick one in Settings > Cowork > Preferred browser |
| Claude in Excel / PowerPoint | Spreadsheets and models / slide decks, inside the Office apps | Paid plans, Mac and Windows; one conversation carries across open files, and skills run in both ([announcement](https://claude.com/resources/articles/claude-excel-powerpoint-updates)) |
| Claude for Word / Outlook | Drafting and editing documents, and drafting emails that wait for your review | Generally available on all paid plans (add-ins with Excel and PowerPoint); edits appear as tracked changes or highlighted cells (Claude for Microsoft 365 page; no date or help-center article found) |
| Claude for Google Workspace (beta) | Editing Docs, Sheets and Slides in a sidebar next to the open file | All paid plans; add-on from the Google Workspace Marketplace, then Extensions > Claude > Open Claude. Default asks before each edit ([announcement](https://claude.com/resources/articles/claude-now-works-in-google-docs-sheets-and-slides)) |
| Claude Design | Visual designs on an editable canvas | Set a default design system (Setup & settings). The standalone app at claude.ai/design closes 14 December 2026; the Design artifact type stays |
| Claude Docs | Living docs you share, comment on and export | See Artifacts below |
| Claude Tag (Slack) | Team work in shared Slack channels | See below |
| Mobile app | Sending tasks to Cowork or Claude Code remotely |  |

**Rule of thumb**

- **Quick questions and drafting:** chat, with a light model and tools off.
- **Multi-file document work:** Cowork, with only the connectors you need.
- **Code and data work:** Claude Code, clearing between tasks.
- **Plan in chat, execute in the agentic surface.**
- **In the merged chat-and-Cowork experience,** Claude chooses its tools itself. Ask for a quick answer explicitly, or it may reach for heavier tools. It is rolling out to Pro, Max and Ultra, is in beta on Team, and reaches Enterprise where an admin turns the unified experience on ([Cowork on web, desktop and mobile](https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile)).
- **Enterprise:** the unified chat-and-Cowork experience is generally available from 23 October 2026 ([announcement](https://claude.com/resources/articles/unified-claude-enterprise)). An Owner turns on "Chat and Cowork unified" in Organization settings > Capabilities, org-wide or per custom role; if nobody has changed the setting, it turned on by default on 16 November 2026 where chat and cloud code execution are on. Efficient mode, set on the Models page or a role's Models tab, keeps it on Sonnet and Haiku, with new sessions starting on Sonnet 5.5 at low effort. Zero Data Retention, HIPAA-ready and CMEK organisations stay on their current setup ([Enterprise setup](https://support.claude.com/en/articles/17444462)). Desktop deployments on third-party platforms switched to it on 10 November 2026 at 12:00 PT (desktop configuration page) unless an admin sets `desktopHome` ([desktop changelog](https://claude.com/docs/cowork/changelog)).
- **Connectors and skills work in both chat and Cowork**, because they're attached to your account.
- **Cost difference:** Anthropic doesn't publish a chat-vs-Cowork multiplier. Check Settings > Usage for your own numbers.

### Artifacts

Artifacts are pages Claude makes that open in their own editor, start private and can be shared. Start one by asking, from Output in the message box, or from the Artifacts tab ([what are artifacts](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them)).

| Type | For | Export | Plans |
| --- | --- | --- | --- |
| Docs | Living documents you edit with Claude and your team | Word, PDF, Markdown, Google Docs | All |
| Slides | Decks from notes, reports or chat content | PowerPoint, PDF, Google Slides | All |
| Design | Visuals, mockups, prototypes, one-pagers, landing pages, built with your design system | .zip, PDF, PowerPoint, HTML | All |
| Design system | Reusable colours, fonts and components applied to new decks and designs |  | Pro, Max, Team and Enterprise, beta ([artifacts with a keyboard or screen reader](https://support.claude.com/en/articles/17457950-use-artifacts-with-a-keyboard-or-screen-reader)) |
| Data (dashboards in beta) | Dashboards, data stories, narrated short videos and letters built from data platforms or connected apps; each dashboard shows its query and last refresh |  | Pro and up; on by default on Team, and on Enterprise unless an owner has saved a setting (admin guide) |
| Motion (beta) | Animated explainers, charts and walkthroughs | MP4 | Team and up; on by default on Team, off by default on Enterprise ([get started with Claude Motion](https://support.claude.com/en/articles/17454997-get-started-with-claude-motion)) |
| Sheets, Whiteboards (beta) | Spreadsheets with formulas across tabs that you and Claude edit in the same cells; shared boards for thinking through ideas with Claude and your team |  | Pro and up; on by default on Team, off on Enterprise until an owner turns them on in Organization settings > Artifacts |

- **Needs** Settings > Capabilities > "Cloud code execution and file creation".
- **Usage:** artifacts that call Claude run on each viewer's own plan limits; each person connects their own apps.
- **Storage:** 20 MB per artifact, text only; check for shared storage before entering sensitive data.
- **Legacy artifacts** (before 16 September 2026) still open and share, but new ones can't be made; Cowork live artifacts from before 19 August 2026 can't be edited in place.
- **Admins** switch each type on or off in Organization settings > Artifacts. Since 15 October 2026 Docs, Slides and Design are on by default on Enterprise ([admin guide](https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans)).
- **Hand off to Claude Code** (desktop, v3.1623.0): the menu under a design's name opens Claude Code with a prompt to build the design in your codebase, or gives you the prompt to paste ([desktop changelog](https://claude.com/docs/cowork/changelog)).

### Cowork: cloud or local

There's no "run in cloud" button. Where a task runs depends on how you start it and what it needs.

- **Runs in the cloud:** tasks started on the web or mobile app, and scheduled tasks. They use the files and connectors saved to your Claude account. From 6 October 2026, new Cowork tasks on Pro, Max and Ultra run in the cloud; the "only on your computer" option is gone and can't be switched back, so use Claude Code on desktop for local-only work.
- **Still needs your computer on, even in a cloud session:**
  - local folders, which a cloud session can use only while the desktop app is open;
  - local connectors, and plugins with local MCP servers;
  - browser use and computer use.
- **Memory:** shared with Cowork when it runs in the cloud; local Cowork sessions don't use it, so put essential context in Cowork instructions or files (Cowork in the cloud help article).

### Keeping your computer awake

- **Chat doesn't need it.** Cowork tasks that run on your computer stop when it sleeps.
- **Claude Desktop has keep-awake switches** (paths in Setup & settings › Where each setting lives), so local work keeps running on an idle machine. Admins can hide them with `keepAwakeEnabled` (desktop v2.7032.0; [configuration](https://claude.com/docs/third-party/claude-desktop/configuration), [desktop scheduled tasks](https://code.claude.com/docs/en/desktop-scheduled-tasks)).
- **It only stops idle sleep.** Closing a laptop lid can still sleep the machine; on Windows, change the lid action in Power Options.
- **OS fallbacks (operating-system tools, not Anthropic features):** PowerToys Awake on Windows, `caffeinate -i` on Mac.

### Claude Tag (Slack)

- **How it works:** tag @Claude in a Slack channel and hand it work. It splits the task into stages, works through them with the tools your organisation has given it, and posts results in the thread.
- **One Claude per channel,** shared by the team: anyone in the channel can see its work and continue a task someone else started. Commits and pull requests show the Claude GitHub App as the author.
- **Access:** Team and Enterprise plans. An Owner of the Claude organisation pairs the Slack workspace, and owners control who can use it. No per-seat charge. From 14 October 2026 (Claude Code v2.1.300) an Owner or Claude Tag admin can allow Slack Connect channels shared with another organisation (off by default), and connector actions that need approval show you a private Allow once / Deny card ([Claude Tag overview](https://claude.com/docs/claude-tag/overview)).
- **Admin API (beta, from 23 October 2026):** Enterprise organisations can read and change Claude Tag settings per Slack channel or workspace through the [Claude Tag API](https://platform.claude.com/docs/en/manage-claude/claude-tag-api), using an Admin API key the primary owner creates in claude.ai ([release notes](https://platform.claude.com/docs/en/release-notes/overview)).
- **When to use it:** team work in shared channels. Personal work on your own files belongs in Cowork or Claude Code.

### Claude Duet (research preview)

- **What it is:** a separate app, launched 21 October 2026, where Claude works as a proactive agent: a morning brief, ongoing monitoring of connected apps, and delegated tasks in one ongoing thread, plus separate channels that share its memory. It runs on its own virtual machine with a browser, so your devices can be off ([announcement](https://claude.com/resources/articles/claude-duet)).
- **Access:** a Pro, Max or Ultra plan, a Claude account in the US and an invitation from the waitlist; invitations go out in waves and are tied to the email you gave the waitlist. Not yet on Team or Enterprise (planned later); no date for other countries. iOS, Android and claude.ai (the help page lists only the mobile apps). It carries over memory, skills, plugins and connected apps from your Claude account and can search your past chats ([get started](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)).
- **Cost:** included at no extra cost during the preview and shares your plan's limits, including the 5-hour and weekly limits, at the same rate as chat; background checks count, so it checks accounts at set intervals partly to save usage. During the preview, Duet adds full limit resets to your account (Pro three, Max and Ultra one); each refills both the 5-hour and weekly limits when you use it in Settings > Usage (web or Desktop), and unused resets expire on 15 December 2026. The page doesn't say whether accounts not yet admitted get them. You can't choose a model: it runs on Opus 5.5 and decides the effort itself.
- **Safety:** it asks before sending messages, paying, signing or deleting; some actions, such as trading securities or moving money between accounts, are off-limits even with approval. You can't watch or take over its browser; passwords go into a separate form on your device.
- **Connected apps:** shared with your Claude account, so switching an app off in either turns it off in both; what Duet learned from an app stays until you reset its memory. Purchases use a one-time card from Link, limited to one merchant and amount ([safety, privacy and security](https://claude.com/resources/articles/claude-duet-safety-privacy-and-security)).
- **When to use it:** personal monitoring and errands across your apps. Work on your own files still belongs in Cowork or Claude Code.

### Claude Science (beta)

- **What it is:** a workbench for scientific research, launched 30 June 2026 as a separate desktop app; from 2 December 2026 it is rolling out inside Claude on web and desktop (beta) and access to the standalone app closes. You describe a research task in plain language; Claude writes and runs code in a sandbox, reads the folders you give it, pulls data from scientific databases through connectors, can use your own compute clusters, and saves results as versioned artifacts with a provenance record. It's an app, not a model ([announcement](https://www.anthropic.com/news/claude-science-ai-workbench), [get started](https://support.claude.com/en/articles/16563838-get-started-with-claude-science)).
- **Access:** beta on Pro, Max, Ultra, Team and Enterprise; macOS 13+, Windows 11 x64 and Linux x64. On Team and Enterprise an Owner turns it on in Organization settings > Claude Science, except on the Team plan for scientists, where it's on by default ([product page](https://claude.com/product/claude-science)).
- **When to use it:** long, auditable data analyses and research workflows. General file and document work still belongs in Cowork; code projects in Claude Code.

### Personal Finance (beta)

- **What it is:** a hub in Claude's sidebar, launched 5 November 2026. You sign in to your bank yourself through Plaid to connect bank and card accounts, then ask about spending, balances and fees. Access is read-only: it can't move, manage or invest money ([announcement](https://claude.com/resources/articles/introducing-personal-finance-in-claude)).
- **Access:** rolling out in beta on Pro, Max and Ultra in the US.

### Claude Meetings

- **What it is:** add Claude to a Google Meet call as a visible participant that takes notes, answers questions and builds artifacts during the call. It saves a transcript, summary and screen descriptions, not audio; check that everyone agrees to being transcribed ([use Claude Meetings](https://support.claude.com/en/articles/18325154-use-claude-meetings)).
- **Access:** rolling out in beta from 12 November 2026 on Team and Enterprise, in Claude and Claude Desktop ([release notes](https://support.claude.com/en/articles/12138966-release-notes)). Owners manage it under Organization settings > Products > Claude Meetings (beta): on by default on Team, off by default on Enterprise; not available to ZDR, HIPAA-ready or CMEK organisations. Auto-join is in Settings > Capabilities > Meetings > Auto-join.
- **Usage:** notes, transcripts and answers that don't use connected tools are included; connected-tool use counts toward your own usage. Docs and whiteboards made in a meeting are free through 10 February 2027.

## Extensions

Last verified 9 November 2026. Each extension adds capability and some standing context, so add what you use and remove what you don't.

### Core concepts

| Term | What it is | Analogy |
| --- | --- | --- |
| API | A doorway a program exposes so other software can talk to it | A service counter |
| MCP (Model Context Protocol) | A standard for plugging tools and data into AI assistants | A USB port for AI |
| MCP server / connector | A small program that gives Claude access to one system: read data, take actions | A login to a system |
| Skill | A written how-to (`SKILL.md`) that Claude loads when a matching task comes up | A procedure manual |
| Command | A saved shortcut prompt, triggered by name (`/weekly-report`) | A speed-dial button |
| Sub-agent | A separate helper with its own context, for a focused sub-task | A delegated colleague |
| Hook | A script that runs automatically at set points, e.g. after every edit | An automatic checklist step |
| Plugin | A bundle of skills, connectors and commands (plus sub-agents and hooks) for one job | A role starter kit |

**MCP connection types:** local servers run on your machine (stdio) and read a token from your environment. Remote servers run over the internet (HTTP), and the vendor usually handles sign-in via OAuth.

### What each layer is and what it costs

| Layer | What it is | When it loads | Token cost | Where it works |
| --- | --- | --- | --- | --- |
| Instructions for Claude (account) | Your standing instructions: format, tone, length | Every chat and Cowork session | Small, every turn | Apps, Cowork |
| Styles | A writing style (moving to skills) | When selected | Small | Apps |
| Memory | What Claude remembers from past chats | When relevant; not in Incognito or local Cowork sessions | Small | Apps, cloud Cowork |
| Project instructions | Rules for one project | Every chat in that project | Every turn: keep short | Apps, Cowork |
| Project knowledge | Files for one project | In full; switches to retrieval (RAG) as it nears the context limit | Can be large | Apps, Cowork |
| Connectors (MCP) | Live access to another service's data and actions | When enabled; deferred until used in Claude Code | Token-intensive | Apps, Cowork, Claude Code |
| Skills | Reusable instructions for one kind of task | Only when relevant to the request | Only when used | Apps, Cowork, Claude Code |
| Plugins | A bundle of skills, connectors and sub-agents (plus commands and hooks) | Skills and commands on demand; the rest as configured | Sum of its parts | Chat: skills and commands. Cowork and Claude Code: everything |
| CLAUDE.md | Standing instructions for a code project | Every turn | Every turn: keep short | Claude Code |
| Hooks | Scripts that run on Claude Code events | On events | Can cut tokens, e.g. by pre-filtering logs | Claude Code, Cowork |
| Sub-agents | Separate agents for noisy sub-tasks | When delegated | Only their summary returns to the main context | Claude Code, Cowork |

### Connector, skill or plugin?

Start with the smallest piece that solves the problem, and bundle only when several pieces keep getting used together.

| Question | If yes |
| --- | --- |
| Is Claude missing access to a system? | Connector (MCP) |
| Is Claude missing know-how, or doing the task inconsistently? | Skill |
| Do you always use the same connectors and skills together for one job? | Plugin |
| Will teammates need the same setup? | Plugin (easy to share) |
| Is it one simple, occasional task? | Neither; just ask in chat |

- **Skill example:** "When I ask for a SQL QA review, always check joins, date filters, duplicates and row counts, in this order, and report in this format."
- **Connector example:** Claude needs to read a database, pull tickets or post to a chat tool.
- **Plugin example:** a reporting role kit made of a SQL connector, a QA-review skill, a report-format skill and a `/weekly-report` command.
- **In Claude Code, prefer a CLI** (such as `gh` or `aws`) over an MCP server when one exists. It has less tool overhead.
- **Common mistakes:** building a plugin too early (start with one skill; bundle once three or more pieces belong together); adding an MCP to fix a method problem (access doesn't create consistency; a skill does); writing a skill to fix an access problem (instructions can't reach data Claude isn't connected to).

### Where each works

| Feature | Chat | Cowork | Claude Code |
| --- | --- | --- | --- |
| Connectors (MCP) | Yes; mostly reads and reports | Yes; chains several tools and acts | Yes, plus local MCP servers |
| Local MCP servers | Desktop app only (desktop extensions or the config file) | Only through plugins that bundle a local server, via the desktop app | Yes |
| Skills | Yes | Yes | Yes |
| Plugins | Skills and commands only | Everything | Everything |
| Hooks and sub-agents | No | Yes, via plugins | Yes |
| Projects (knowledge, instructions, memory) | Yes | Yes | Uses CLAUDE.md instead |
| Scheduled tasks | No | Yes, in the cloud | Headless mode in scripts or CI; desktop Routines |
| Browser use | Claude in Chrome | Built-in browser (desktop) | Via a browser MCP server such as Playwright |

### Connectors

- **Connect only what you use**, and switch connectors off in chats that don't need them (Customize > Connectors; per chat from the + menu > Connectors). They're attached to your account, so set them up once and they work on every surface that supports them.
- **In Cowork, connectors reach services through Anthropic's cloud.** A custom connector's server must be reachable over the public internet; one on a private network works only if its firewall allows Anthropic's IP addresses.
- **Google Docs, Sheets and Slides connectors (beta)** let Claude create and edit Google files from a chat, with your existing Google sharing permissions. On Team and Enterprise an owner must enable them first. For work inside one open file, the Claude for Google Workspace add-on (Surfaces) fits better ([announcement](https://claude.com/resources/articles/claude-now-works-in-google-docs-sheets-and-slides)).
- **Treat what connectors and web pages return as data, not instructions.** Content from other people can contain prompt injections, so be wary of connectors that can both read untrusted content and send data out. Start connectors read-only with the narrowest scopes and grant write access only where needed.

### Finding and building MCP servers

- **Official registry:** [registry.modelcontextprotocol.io](https://registry.modelcontextprotocol.io). **Reference servers:** [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) (learning examples, not production-grade).
- **Third-party directories:** Glama.ai (security-scanned), PulseMCP, mcp.so, Smithery. Check them first; someone may already have built what you need.
- **Build your own in code** with the official MCP SDKs (Python, TypeScript and others) or FastMCP (Python): wrap an API or a database query as a named tool. **No-code:** n8n's MCP Server Trigger node.
- **Design tips:** several small, narrowly scoped servers beat one broad one; design tools around user goals, not a 1:1 copy of an API; write clear tool names and descriptions, because Claude chooses tools from them.
- **Where to start:** automate across apps without code → an automation hub such as Composio or n8n; operate a website with no API → a browser server such as Playwright MCP, or Claude in Chrome; connect Claude to your own system or database → a custom MCP server. Third-party tools and servers worth knowing are in Automation & safety.

### Plugins

- **Available on all paid plans.** Add them from Customize > Plugins > Discover. They're saved to your account, so they follow you to chat, Cowork and Claude Code ([use plugins in Claude](https://support.claude.com/en/articles/13837440-use-plugins-in-claude)).
- **Role kits:** Anthropic's library covers sales, finance, legal, marketing, HR, engineering, design, operations, data analysis and more. Browse at [claude.com/plugins](https://claude.com/plugins) or the open-source [knowledge-work plugins](https://github.com/anthropics/knowledge-work-plugins). A plugin's details page says which surfaces it supports and which apps it connects to.
- **What installing does:** Claude gains the plugin's skills and commands and follows its built-in methods instead of improvising. Hooks and sub-agents run only in Cowork and Claude Code; in chat they show as greyed out.
- **Plugins can include local MCP servers** that run with the same permissions as any program on your computer. Install only from sources you trust.
- **Customise:** in Cowork, open an installed plugin and click Customize. Claude rewrites its skills and connectors to match your tools, terms and process.
- **Build your own** with the Plugin Create plugin or from Anthropic's templates. Everything is plain files (`plugin.json`, `skills/`, `.mcp.json`), so it's easy to edit, version and share.
- **Organisation-managed plugins** can't be edited; make your own copy if you need changes. Required plugins can't be turned off. On Team and Enterprise, plugins can be shared with colleagues (on Enterprise, also with groups).
- **Industry plugins and templates:** [Claude for Financial Advisors](https://claude.com/resources/articles/claude-for-financial-advisors) (install from the Cowork plugin browser), [Claude for Nonprofits](https://claude.com/resources/articles/expanding-claude-for-nonprofits) (installed automatically for verified nonprofits on Team and Enterprise), and ready-made [legal artifacts](https://claude.com/resources/articles/introducing-artifacts-for-legal-work) (cite check, jurisdiction survey, matter board, playbook deviation, regulatory horizon scan, tabular review), plus partner-built and access-to-justice artifacts, in the artifacts gallery.

### Skills

- **Make a skill for any procedure you repeat:** a review checklist, a house style, a report format, a handoff brief. Skills are on all plans and need code execution on ([what are skills?](https://support.claude.com/en/articles/12512176-what-are-skills)).
- **Build one by asking Claude**; the skill-creator skill packages it for you. Manage them in Customize, alongside plugins and connectors.
- **Write a precise description** that says when to use it in plain words. It decides when the skill loads.
- Test and version them as in Automation & safety › Making automation reliable.

### Projects

- **Use a Project for each recurring area of work.** Keep its instructions short and remove files you no longer use; below the retrieval threshold, project knowledge loads in full into every chat.
- **Projects have their own memory and scheduled tasks**, and a Cowork session in a project uses the project's knowledge as context ([Cowork on web, desktop and mobile](https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile)) ([Projects in Cowork](https://support.claude.com/en/articles/14116274)).

## Automation & safety

Last verified 4 December 2026. Automate repeatable work with built-in features first, add third-party tools only where Claude lacks access, and keep a human checkpoint on anything irreversible.

### Underrated built-in features

**Claude apps**

- **Custom skills:** package a repeatable method once and it applies automatically. Ask Claude to build one.
- **Projects:** shared instructions, files and memory per workstream.
- **Memory and past-chat search:** continue earlier work without re-pasting context. Memory is on all plans (on by default for organisations created from 31 October 2026; older organisations start with it off); chat search needs a paid plan; each project keeps its own memory; incognito chats are not saved or remembered. Toggle in Settings > Your Claude ([chat search and memory](https://support.claude.com/en/articles/11817273)).
- **AI-powered artifacts:** small apps that call Claude (and connected MCP servers) themselves, so you can build internal tools without a backend; with persistent storage they keep trackers, logs and checklists between sessions.
- **Inline visuals (beta):** Claude draws interactive charts and diagrams inside a reply and adjusts them as you talk; on by default on all plans, and in Cowork on paid plans. They're temporary: ask for an artifact when you want to keep or share one ([announcement](https://claude.com/blog/claude-builds-visuals)).
- **Claude in Chrome:** a browsing agent, with saved shortcuts and workflows you can re-run ([get started](https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome)).
- **Scheduled tasks in Cowork:** recurring jobs that run in the cloud (Setup & settings).

**Scheduled task, on-demand task or skill?** Use a task for a self-contained job that runs on its own, and a skill for a repeatable method you apply to the work in front of you.

|  | Scheduled task | On-demand task | Skill |
| --- | --- | --- | --- |
| Starts | On its cadence: hourly, daily, weekly or weekdays | Only when you run it (frequency "manually", or Run on demand from Scheduled tasks in the sidebar) | When you ask for it, or when Claude judges it relevant |
| Runs in | Its own Cowork session, remotely (locally if it needs local files or apps) | Its own Cowork session, remotely (locally if it needs local files or apps) | The chat or session you are in |
| Context | Its saved prompt | Its saved prompt | Your current conversation, files and connectors |
| Where to make it | Cowork, or the new Claude experience; paid plans | Same as scheduled | Chat, Cowork and Claude Code; all plans; needs code execution on |
| Usage | A multi-step task each run, which uses more than a quick question; the cost does not grow with your chats | Same, but only when run | Loads only the relevant skills; runs inside your chat, so it costs more late in a long chat |
| Best for | Recurring checks, reports and digests | Fixed jobs you start when needed | Your way of doing a kind of work: reviews, formats, checklists |

Sources: [Schedule recurring tasks in Cowork](https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork) · [What are skills?](https://support.claude.com/en/articles/12512176-what-are-skills) · [Get started with Cowork](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork)

**Claude Code**

- `CLAUDE.md`, custom slash commands, hooks, sub-agents and a plugin marketplace (`/plugin`).
- **Headless mode** (`claude -p`): run Claude in scripts, scheduled jobs or CI such as GitHub Actions.
- **Dynamic workflows:** Claude writes a script that runs many subagents in the background, for audits, migrations or cross-checked research (`/deep-research` is built in). Trigger one with `ultracode` or "use a workflow" in a prompt; `/effort ultracode` does it for every task and uses limits much faster. Runs count toward plan limits; test on a small slice first and watch `/workflows`. From v2.1.296, the `CLAUDE_CODE_WORKFLOW_SUBAGENT_MODEL` variable runs every workflow agent on one model, such as a cheaper one, while other subagents keep theirs. On Pro, turn on in `/config` ([dynamic workflows](https://code.claude.com/docs/en/workflows)).
- **Background and team tools:** Monitor runs a command in the background and feeds each output line back to Claude; ScheduleWakeup paces a self-paced `/loop`; ListAgents and SendMessage let sessions and agents message each other ([cross-session messaging](https://code.claude.com/docs/en/cross-session-messaging)); ShareOnboardingGuide uploads `ONBOARDING.md` and returns a share link; ReportFindings returns code-review findings as a structured list ([tools reference](https://code.claude.com/docs/en/tools-reference)).
- **Claude Mods** (v2.1.287+; terminal and the desktop Code tab): plugins that change Claude Code's deeper behaviour. The built-in **"You should know"** mod is a side agent that watches longer tasks and shows a note above the prompt when it finds something you might miss. Off by default: turn it on with `/plugin enable cc-plugin-you-should-know@builtin` (first-party sessions with telemetry on); turn it off in `/plugin` > Installed. No separate fee, but a mod's model calls use your plan or API key; its token use isn't published, so compare a session with it on and off. Use it for sessions where a missed detail is costly (migrations, multi-file refactors, long debugging, config, credential and CI changes); skip it for quick fixes ([Mods overview](https://code.claude.com/docs/en/plugins/mods/overview) · [mods API](https://code.claude.com/docs/en/plugins/mods/api)).

**Claude API**

- Tool use (function calling), structured JSON output, batch processing (cheaper, asynchronous bulk jobs) and prompt caching (rates in Plans & pricing). See the [docs](https://docs.claude.com).
- **Claude Agent SDK:** build your own agents on the same foundations as Claude Code. Used with a Claude plan, the Agent SDK, `claude -p` and third-party apps draw from your plan's limits; Max, Ultra and Team monthly API credits cover the Agent SDK and claude -p only with an API key from your linked Console organization, and the previously announced Agent SDK usage changes are paused ([Agent SDK on your plan](https://support.claude.com/en/articles/15036540-use-the-claude-agent-sdk-with-your-claude-plan)).
- **One agent loop first (Anthropic guidance, 22 October 2026):** prefer a single agent that loads skills and finds tools with tool search over a team of subagents. Keep a subagent only for measurable context bloat, parallel work that needs a fresh context, or tool-selection problems; build about 10 golden test cases, then fold subagents in one at a time and compare ([article](https://claude.com/resources/articles/building-agents-when-to-fold-subagents-into-your-main-agent-loop)).
- **Managed Agents dynamic workflows (beta, from 9 October 2026):** an agent can write a workflow that runs many agents in phases in the background, for example to review hundreds of documents ([release notes](https://platform.claude.com/docs/en/release-notes/overview)).
- **Observability (from 14 October 2026):** OpenTelemetry export (beta) traces Messages API requests and Managed Agents sessions in your own observability backend; Managed Agents scheduled deployments are also available on Claude Platform on AWS ([release notes](https://platform.claude.com/docs/en/release-notes/overview)).
- **Code Review (generally available from 15 October 2026):** Team and Enterprise admins turn it on in Claude Code settings, install the GitHub App and pick repositories; it then reviews new pull requests automatically, at Quick, Standard (default) or Deep per repository, in about 6–10 minutes. Eligible Enterprise organisations can claim at least $10,000 in Code Review credits by 15 January 2027, valid 30 days after claiming ([announcement](https://claude.com/resources/articles/code-review-is-now-generally-available)).
- **Claude Ship (beta, announced 23 November 2026):** Team and Enterprise organisations using GitHub get three agents per repository: Code Review (generally available), PR Steward (beta; fixes review feedback, failing checks and merge conflicts in the cloud, designed not to approve or merge) and Claude Approvals (beta; a policy file in the repo decides which changes Claude may approve). An Owner turns them on one repository at a time in Organization settings > Claude Ship, starting with Code Review, then PR Steward in Manual mode (`@claude steward`), then Approvals in observe mode. Usage is billed on tokens through usage credits, separately from the plan's included usage; admins can set spend limits for Code Review and PR Steward, and PR Steward has none until one is set. Not available with Zero Data Retention, the HIPAA configuration or customer-managed encryption keys. In Claude Code v2.1.330 or later, `/ship` opens a PR, runs a review and watches for feedback and failing checks in your own session (counts as normal usage; not on native Windows). The Code Review setup page still says Admin settings > Claude Code while the Claude Ship docs say its settings moved to Claude Ship; check the screen ([announcement](https://claude.com/resources/articles/introducing-claude-ship), [docs](https://code.claude.com/docs/en/claude-ship), [/ship](https://code.claude.com/docs/en/ship-command)).
- **API version 2026-10-21 (from 21 October 2026):** new SDK and CLI major versions send it by default. It removes temperature, top\_p and top\_k (sending them returns a 400 error) and moves documents out of assistant messages; staying on your current SDK keeps 2023-06-01, and no end date for that version is given. The SDKs are now Apache 2.0 ([migration guide](https://platform.claude.com/docs/en/api/migration-2026-10-21)).
- **Org controls (from 20 October 2026):** admins can turn web fetch off or set allowed and blocked domains on the Capabilities page; Managed Agents follow those rules. User profiles let an enforcement action apply to one end customer instead of the whole organisation (Enterprise inference hooks also left beta; organisation webhooks, in beta, report when a profile is restricted or released) ([release notes](https://platform.claude.com/docs/en/release-notes/overview)).
- **Claude Models on Google Cloud (Anthropic managed; generally available from 22 October 2026):** the full Claude API run by Anthropic, reached through your Google Cloud project with Google Cloud IAM and billing; US and Global endpoints; new API features ship the same day. Opus 5.5 fast mode is available there (prices in Plans & pricing). Google's own managed offering remains for strict data residency ([announcement](https://claude.com/resources/articles/claude-models-on-google-cloud-anthropic-managed)).
- **Recent API changes:** Messages API and Token Counting requests can be up to 128 MB (was 32 MB, from 28 October); a Usage and Cost Analytics API is in beta and the old Usage and Cost API is legacy (29 October); message threads (beta, 2 November) keep the conversation on the server, expiring 5 minutes after the last request; linked billing (beta, 17 November) lets customers pay for Claude usage in your app through their own Claude organization, using billing\_policy on /v1/messages or /v1/chat/completions with the header user-profiles-billing-2026-10-01 ([release notes](https://platform.claude.com/docs/en/release-notes/overview)).
- **Self-hosted Managed Agents (from 12 November 2026):** run the whole Managed Agents service on your own infrastructure, storing agents, sessions and history there; model requests go to the provider you choose (Anthropic by default). Access through your Anthropic account team ([release notes](https://platform.claude.com/docs/en/release-notes/overview)).

### Third-party tools with MCP or API support

Third-party facts, last checked September 2026; free tiers change often, so check each vendor before relying on them. All figures here are unconfirmed by Anthropic.

**Automation hubs (one connector, many apps)**

| Tool | What it does | Free tier | Watch-outs |
| --- | --- | --- | --- |
| n8n | Drag-and-drop workflow builder with a built-in MCP server; its MCP Server Trigger node turns any workflow into a Claude tool | Self-hosted Community Edition: free, unlimited executions (you pay for the server) | Instance MCP server in preview; some reports of auth issues with self-hosted n8n as a claude.ai connector. Use Bearer auth |
| Composio | Managed catalogue of ready-made app connections through one endpoint | 100k tool calls, 50k trigger events, 3 members a month; hard cap, then usage pauses at no charge | Your data passes through a managed service |
| Pipedream | Code-first workflows; its MCP endpoint exposes thousands of app actions | About 100 credits a month (1 credit ≈ 30 s compute at 256 MB per workflow segment), 3 workflows, 3 accounts; sources conflict on the quota | Small free tier; acquired by Workday (2025) |
| Zapier MCP | Widest app reach (9,000+ apps) | 100 tasks a month; each MCP call costs 2 tasks | Effectively a trial on the free plan |
| Others | IFTTT, Latenode, Activepieces, Make | Varies | Compare before choosing |

- **n8n has three MCP pieces:** the built-in instance server runs workflows you expose; the MCP Server Trigger node turns one workflow into a tool any MCP client can call; the community `n8n-mcp` server teaches Claude n8n's 2,000+ nodes so it can design and validate workflows. Example: build a "weekly report" workflow once, then tell Claude "run the weekly report".
- **Composio** has the best free-tier value of the hubs; example: "find unread client emails and add them as rows in my tracking sheet".
- **Bottom line for free use:** self-hosted n8n and Composio have the most usable free tiers; Zapier's and Pipedream's are only big enough for testing.

**Single-purpose MCP servers**

| Server | What it does | Cost notes |
| --- | --- | --- |
| Playwright MCP (Microsoft) | A real browser for Claude: navigate, click, fill forms, read pages; works through the page's accessibility tree, so it's more stable than screenshot automation and needs no vision model. Good for sites with no API (log into a portal and download a report) and for testing | Free, open source; Node.js 18+ |
| Chrome DevTools MCP | Browser debugging and performance | Free, open source |
| GitHub MCP | Repos, code, issues, pull requests, Actions | Free with a GitHub account; a read-only flag exposes read tools only, and toolsets can be switched off so unused tools don't load |
| Context7 | Up-to-date programming library docs, so Claude doesn't write outdated code | Keyless with low limits; a free key raises them |
| Supabase MCP | Hosted Postgres: tables, queries, migrations | Free server; branching needs a paid plan. Set `read_only` (every query runs as a read-only Postgres user) and `project_ref` (scopes it to one project) |
| Cloudflare MCP | Managed remote servers reached with OAuth: docs, Workers bindings, DNS, observability, Radar, audit logs | Free; needs a Cloudflare account |
| Web search servers | Search for tools without built-in search; mainly useful outside claude.ai (Claude Code, your own apps), since claude.ai has search built in | Brave is no longer free ($5 monthly credits, card required); Parallel Search MCP is keyless with rate limits |
| Vendor servers (Sentry, Vercel, Notion, Atlassian, HubSpot, Stripe) | Official servers for those products | Usually tied to your product plan; some meter usage |

- **Anthropic reference servers** (for learning how MCP works): Filesystem (read and write local files), Fetch (a web page as text), Git (code history), Memory (notes to recall), Time (time zones and dates), Sequential Thinking (step-by-step planning) and Everything (a test server).
- **Directory sizes** (third-party counts): Glama 14,000+ servers with security scanning, PulseMCP 11,000+ quality-filtered, mcp.so 19,000+.

### Security and good practice

- **Connectors:** least privilege and prompt injection are covered in Extensions › Connectors.
- **Keep approvals on** for anything that writes, sends, pays or deletes.
- **Audit community servers and plugins:** local MCP servers run with your permissions, so read the code or stick to official and vendor servers.
- **Secrets:** keep API keys in environment variables or a secret manager, never in prompts, skills or repos. Rotate any exposed key.
- **Metering:** know how each service counts usage (tasks, credits, calls) before running loops or batch jobs.
- **Data handling:** check where a hosted connector stores and processes your data, especially customer or regulated data.
- **Usage Policy:** an updated policy applies from 12 November 2026. It adds rules on deceptive campaigns and fake activity, weapons software and armed drones, surveillance, and hardware Claude controls (an operator must be able to stop it, and it must hold a safe state if Claude disconnects) ([announcement](https://www.anthropic.com/news/2026-usage-policy-update)).
- **Claude Security (Enterprise, public beta):** from 21 October 2026 it scans connected repositories continuously, marks findings fixed when the fix ships (reopening if they return), keeps an editable threat model, and offers an API, webhooks and an MCP connector for Claude.ai and Claude Code. Admins enable it in the admin console; organisations get $25,000 in free usage credits a month for two months, covering usage to 31 December 2026 ([announcement](https://claude.com/resources/articles/claude-security-now-scans-continuously-and-tracks-fixes)).
- **AI-content marking:** Claude's text from newer models (including Fable 5.1, Opus 5.5, Sonnet 5.5 and Haiku 5.5) carries an invisible watermark that survives copying but not all editing, and generated files such as PNG and JPEG carry C2PA Content Credentials. From 3 November 2026 it also covers Mythos 5, Opus 4.7 and Sonnet 4.6; on Sonnet 4.6 a non-default temperature, top\_p or top\_k may drop it. Rollout on Amazon Bedrock was due to complete by 10 November 2026; the help page does not yet say it has. From 16 November 2026 text from Opus 4.6, Opus 4.5, Sonnet 4.5 and Haiku 4.5 is watermarked too on supported platforms; a non-default temperature, top\_p or top\_k might drop it (release notes). It is applied at the model level ([how Claude marks AI-generated content](https://support.claude.com/en/articles/16266773-how-claude-marks-ai-generated-content), [text watermark](https://platform.claude.com/docs/en/build-with-claude/text-watermark)).
- **Enterprise admin and security controls (5 November 2026):** inference hooks (prompt and pre-tool-call) are generally available. A security center, centralized management, Claude Desktop settings management, signing a member out everywhere through the Admin API, and a self-serve IP allowlist in the Console are in beta. An EDR sensor in Cowork is in beta for Team and Enterprise on macOS and Windows ([announcement](https://claude.com/resources/articles/claude-enterprise-security-updates), [IP allowlist](https://platform.claude.com/docs/en/manage-claude/ip-allowlist)).

### Making automation reliable

- **Write skill and tool descriptions carefully;** Claude decides what to load from them.
- **Test on 3–5 real cases,** including edge cases, before relying on a skill or workflow.
- **Version your files:** skills and plugins are plain files, so keep them in Git or a shared folder and note what changed.
- **Keep a human checkpoint** for irreversible steps: sending, publishing, deleting, paying.
- **Log outputs** of scheduled and headless runs so failures are visible.

## Models, effort & thinking

Last verified 4 December 2026. Use the newest model in each tier: every current model costs the same or less per token than the one it replaced (prices in Plans & pricing). The example tasks below illustrate Anthropic's guidance; they aren't tested results.

### Quick picker

| If the task is… | Start with | Effort |
| --- | --- | --- |
| Simple, repetitive or high-volume | Haiku 5.5 | Low–Medium (default Medium) |
| Everyday work: a query, a report section, a small fix, a document | Sonnet 5.5 | Low–Medium (default Medium in the apps and Claude Code) |
| Complex: multi-step logic, several files, unclear requirements | Opus 5.5 | Medium (its default) |
| Hard and high-stakes, where Opus 5.5 at High still falls short | Fable 5.2 | High (API default; Medium in the apps and Claude Code) |

**Escalation rule ([Anthropic](https://claude.com/blog/claude-model-and-effort-level-in-claude-code)):** if Claude had the context but still got it wrong, move up a model tier. If it cut corners (skipped a file, didn't check its work, stopped early), raise the effort instead.

### Current models

#### Fable 5.2: toughest challenges

Released 9 November 2026 as the same underlying model as Mythos 5.2, at a lower price than Fable 5.1 and with output up to 30% faster ([announcement](https://www.anthropic.com/claude-fable-and-mythos-5-2)). It has a 1M-token context window, 128K max output and always-on adaptive thinking ([release notes](https://platform.claude.com/docs/en/release-notes/overview)). Anthropic's advice is to start at High, the API default, and step down to Medium or Low once quality holds ([effort docs](https://platform.claude.com/docs/en/build-with-claude/effort)); the apps and Claude Code default to Medium (announcement). Anthropic still recommends Opus 5.5 as the daily driver. Which plans include it is in Plans & pricing.

**Best at:** problems that need sustained, deep reasoning across a lot of material, where cheaper models plateau.

| Effort | Typical examples |
| --- | --- |
| Medium | Reviewing a complex design or data model for flaws. Reconciling figures that don't match across several sources. |
| High (recommended start) | Designing a new data model or architecture from scratch. A long autonomous refactor of interdependent modules. Root-causing an intermittent bug nobody has pinned down. |
| Extra high (XHigh) / Max | Only for the most capability-sensitive work, when High is close but not quite right and the result is worth the cost. |

**Avoid for:** routine work; see the Opus 5.5 benchmark note below.

#### Opus 5.5: the workhorse for complex work

Anthropic describes it as a daily driver for serious coding and knowledge work ([Claude Opus](https://www.anthropic.com/claude/opus)). Default effort is Medium; thinking is adaptive and always on, and effort controls how much it thinks ([docs](https://platform.claude.com/docs/en/models/opus-5-5/whats-new-opus-5-5)).

**Best at:** multi-step coding and analysis, long agentic tasks, and work that needs judgment. At its default Medium effort it outscored both Opus 5 and Fable 5.1 at Max on CursorBench, Anthropic's test of ambiguous multi-file coding tasks. A tester quoted by Anthropic reported 20–25% fewer output tokens than Opus 5 at High.

| Effort | Typical examples |
| --- | --- |
| Low | Explaining what existing code or a query does. Small, well-specified edits: add a column, rename fields, fix an obvious error. |
| Medium (default) | A multi-join query with window functions. A report or dashboard spec from requirements. Debugging a query that returns wrong totals. Most Claude Code tasks. |
| High | Changes spanning many files. Optimising a slow query on a large table. Migrating logic between systems. Ambiguous requirements that need interpreting. |
| Extra high (XHigh) / Max | Rarely; only if High fails and moving up to Fable 5.2 isn't an option. |

**Avoid for:** pure formatting or bulk text work, where Sonnet 5.5 or Haiku 5.5 are cheaper and just as good.

#### Sonnet 5.5: best value for everyday work

Released 28 September 2026 at Sonnet 5's price. Anthropic says it needs far fewer tokens than Sonnet 5 for the same work, costing up to 30% less per task ([Anthropic](https://www.anthropic.com/claude-sonnet-5-5)). It has a 1M-token context window and 128K max output ([docs](https://platform.claude.com/docs/en/models/sonnet-5-5/overview)). Default effort is Medium in the apps and Claude Code, and High on the API. Its effort levels are recalibrated, so a level doesn't match the same level on Sonnet 5. Anthropic's starting points: Medium for agentic coding, Medium or Low for chat ([effort docs](https://platform.claude.com/docs/en/build-with-claude/effort)). Model ID: `claude-sonnet-5-5`.

**Best at:** well-scoped everyday tasks, fixing bugs, and polished documents, slides and spreadsheets; also the bulk of standard coding, SQL, reports and drafting.

| Effort | Typical examples |
| --- | --- |
| Low | A straightforward query with a couple of joins. Summarising a document. Drafting an email or status update. Turning a spec into a checklist. |
| Medium (default in apps and Claude Code) | A query with grouping, date logic and CASE rules. Fixing a bug in an existing script. Writing test cases. Cleaning messy data. A polished report, slide deck or spreadsheet. |
| High | Tricky debugging where the cause isn't obvious. Subtle business rules, such as counting each customer once across duplicate records. If High still struggles, switch to Opus 5.5. |
| Extra high (XHigh) / Max | Avoid for everyday work; test it on your own task first. |

**Avoid for:** long autonomous tasks across many files that need careful judgment; use Opus 5.5.

#### Haiku 5.5: fastest and cheapest, now with effort levels

Released 7 October 2026 for high-volume, cost-sensitive work ([Anthropic](https://www.anthropic.com/claude-haiku-5-5)); the pricing page lists Haiku on all plans, including Free, without naming the version ([plans & pricing](https://claude.com/pricing)). It is the first Haiku with effort levels: Low, Medium (default), High, XHigh and Max. It has a 1M-token context window and 128K max output, and is the default Haiku in Claude Code on the Anthropic API (Claude Code model configuration; sizes: [docs](https://platform.claude.com/docs/en/models/haiku-5-5/overview)). Anthropic puts its cost at about 75% below Haiku 4.5 on average, despite the newer tokenizer (Plans & pricing). Sampling parameters (temperature, top\_p, top\_k) must be left at defaults. It retires not sooner than 7 October 2027.

**Best at:** classification, extraction, routing, summaries, sub-agents and simple browser or support tasks at volume. Anthropic says Sonnet 5.5 and Opus 5.5 remain better for complex agentic coding.

| Effort | Typical examples (Anthropic's starting points, effort docs) |
| --- | --- |
| Low | Chat, short tool tasks, simple high-volume requests |
| Medium (default) | The starting point, including agentic coding |
| High | Knowledge work, longer agent tasks, strict instruction following |
| Extra high (XHigh) / Max | Only where your own tests show a gain; compare with Sonnet 5.5 first |

**Avoid for:** judgment-heavy, multi-step work across large codebases.

#### Haiku 4.5: previous small model

Superseded for new work: Anthropic now suggests starting with Haiku 5.5 ([choosing a model](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model)). It has **no effort levels**: its only control is the Extended thinking toggle. Still active and not deprecated, though the earliest retirement date on the deprecations page (not sooner than 15 October 2026) has passed; Anthropic gives at least 60 days' notice before a retirement ([model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)).

| Setting | Typical examples |
| --- | --- |
| Extended off | Extracting fields from text (dates, IDs, names). Classifying items into fixed categories, such as tagging support tickets. Reformatting data (CSV to JSON). Short factual answers. Simple queries on a known schema. Filling a template. |
| Extended on | Small logic steps, such as checking a list against a set of rules. |

If a task needs more than that, Sonnet 5.5 at Low is usually better and only slightly dearer. **Avoid for:** judgment, multi-step reasoning or large codebases.

### Older models

Older models make sense only as a fixed baseline, for reproducing past results, or while re-tuning a workflow built around one. Check the [models overview](https://platform.claude.com/docs/en/models/overview) and [deprecations page](https://platform.claude.com/docs/en/about-claude/model-deprecations).

| Model | Status | When it still makes sense |
| --- | --- | --- |
| Sonnet 5 | Superseded by Sonnet 5.5 (same price, fewer tokens per task) | Existing workflows only. Default effort is High in the API and Claude Code, so set it explicitly |
| Fable 5.1 / Fable 5 | Superseded by Fable 5.2 (prices in Plans & pricing) | Reproducing old results |
| Opus 5 | Superseded by Opus 5.5 (stronger and cheaper) | Existing workflows. Changing effort doesn't reliably shorten its answers, so ask for length in the prompt |
| Opus 4.8 / 4.7 | Superseded by Opus 5.5 | Fixed baselines. Recommended coding effort XHigh |
| Opus 4.6 / Sonnet 4.6 | Active; older tokenizer (Plans & pricing). Sonnet 4.6 leaves the apps' model selector on 8 December 2026 (Free, Pro, Max, Ultra) | Fixed baselines only (prices in Plans & pricing) |
| Opus 4.5 | Active; deprecated 23 November 2026, retirement tentatively 22 January 2027 (replacement Opus 5.5) | Fixed baselines only |
| Sonnet 4.5 | Retired on the API 30 November 2026 (requests return an error). Replacement: Sonnet 5.5 | None |
| Opus 3, Sonnet 3.x, Haiku 3.x | Retired (Opus 3 on 5 January 2026; Sonnet 3.7 and Haiku 3.5 on 19 February 2026) | None |

### Effort levels

Effort controls how thoroughly the model works: how much it thinks, how carefully it checks, how many tool calls it makes and how far it pushes before checking in. It affects every output token, not just thinking ([effort docs](https://platform.claude.com/docs/en/build-with-claude/effort)).

| Effort | What changes | Use when |
| --- | --- | --- |
| Low | Fast, few steps, little self-checking; significant token savings | The task is clear and mistakes are cheap to spot |
| Medium | Balanced; checks its work; moderate savings | Most tasks |
| High | More exploration and verification | Complex or ambiguous tasks; many files |
| XHigh (Extra high in the apps) | Very thorough; meant for long agentic tasks with token budgets in the millions | Long agentic and coding tasks |
| Max | Everything it can | Rarely. Significant cost for small quality gains |

Effort is a behavioural signal, not a hard budget: at Low, Claude still thinks on hard problems, just less, and on some structured or simpler tasks the top levels can overthink.

- **Rule of thumb:** go up one level only when a run shows the problem is diligence (it missed things), not capability (it misunderstood).
- **Defaults differ by model and surface** (set effort explicitly when comparing or automating):

| Model | Apps | Claude Code | API |
| --- | --- | --- | --- |
| Fable 5.2 | Medium | Medium | High |
| Opus 5.5 | Medium | Medium | Medium |
| Sonnet 5.5 | Medium | Medium | High |
| Haiku 5.5 | Medium | Medium | Medium |
| Sonnet 5, Opus 5 and older | — | High (XHigh on Opus 4.7) | High |

API defaults are from the effort docs and Claude Code defaults from Claude Code's model configuration page; the Sonnet 5.5 app default and Fable 5.2's app and Claude Code defaults are in their launch posts, and other app defaults are as shown in the apps' Effort menu (not on an official page).

- **Changing effort mid-conversation** invalidates the prompt cache on the API unless you use per-message effort (beta). In Claude Code, changing effort keeps the cache on Opus 5.5, Sonnet 5.5, Haiku 5.5 and Fable 5.1 (Claude Code prompt caching page).

### Thinking

On current models thinking is adaptive: effort sets how much the model thinks. At higher levels it thinks more readily and at greater length; at lower levels it may skip thinking on easy problems. Where it can be turned off, do so (or lower effort) for lookups, reformatting, short writing, extraction and classification, and anything where speed matters more than depth; keep it on (or raise effort) for debugging, multi-step logic, planning, performance tuning, maths and reconciliation, and ambiguous requests. If unsure, leave it on: at Low or Medium effort, adaptive thinking spends little on easy tasks anyway ([help center](https://support.claude.com/en/articles/8664678-change-the-model-effort-and-extended-thinking-settings), [effort docs](https://platform.claude.com/docs/en/build-with-claude/effort)).

| Model | Effort levels in the apps | Thinking in the apps | Thinking on the API |
| --- | --- | --- | --- |
| Fable 5.1 (Fable 5.2: always on via the API; not yet in the apps' help article) | Low, Medium, High, Extra high, Max | Always on | Always on |
| Opus 5.5 | Same five | Always on (adaptive) | Always on |
| Sonnet 5.5 | Same five | Adaptive, on by default; can't be turned off | Lowest setting thinks only between tool calls (Low–High); adaptive at XHigh and Max |
| Haiku 5.5 | Same five | Adaptive; can't be turned off | Can be turned off at High or below, not at XHigh or Max |
| Opus 5 | Same five | Can't be turned off | Can be turned off at High or below; disabling at XHigh or Max returns an error |
| Haiku 4.5 | None | Extended thinking on/off toggle | On/off |

### Token consumption

Anthropic doesn't publish a ranking of tokens used per task across models. Per-token prices are exact (Plans & pricing); the rest is estimated.

| Tier (same task, fewest tokens first) | Model | Evidence | Confidence |
| --- | --- | --- | --- |
| Lowest | Haiku 5.5 / 4.5 | Short answers, little thinking | Low (inferred) |
| Low | Sonnet 5.5 | Up to 30% less per task than Sonnet 5 (Anthropic); at Medium it beat Sonnet 5's best Terminal-Bench score for under a tenth of the cost per task (Anthropic) | Medium |
| Low | Opus 5.5 | About 40% fewer calls than Opus 5 on command-line tasks, per a tester quoted by Anthropic ([Anthropic](https://www.anthropic.com/claude/opus)); but it thinks more per turn than Opus 5 at the same effort, most of all at XHigh and Max | Medium |
| Baseline | Opus 5 / 4.8 / 4.7, Sonnet 5 | Newer tokenizer (Plans & pricing); Opus 4.7 scopes its work to the effort level more strictly than 4.6, especially at Low and Medium | Medium |
| Mixed | Opus 4.6 / Sonnet 4.6 | Older tokenizer (Plans & pricing); Opus 4.6 sticks to low effort less strictly than 4.7 | Medium |
| Unknown | Fable 5.1 | No published comparison | — |

Tokens rise from Low to Max, but not by the same amount on every model, and XHigh uses meaningfully more than High. Turning thinking off (where possible) saves the thinking tokens, but effort still sets text length and tool calls; no published figure says how many tokens thinking adds, so measure it on your own tasks (Benchmarking).

### Common mistakes

- **Max "to be safe."** Usually slower and dearer with no quality gain.
- **Raising effort when the model lacks capability.** If Sonnet 5.5 at High still gets it wrong, switch to Opus 5.5 at Medium.
- **Using Opus or Fable for text jobs.** Summaries, emails and formatting rarely benefit.
- **Comparing raw token counts across model generations.** Tokenizers differ; compare cost instead.
- **Assuming controls carry over.** Each new model can have different effort levels, defaults and thinking options.
- **Judging from one run.** Repeat promising settings before changing your defaults.

## Usage & limits

Last verified 27 November 2026. Every turn resends the whole conversation, so usage grows with context size, not message count. All surfaces (chat, Cowork, Claude Code, Desktop) draw from the same limits ([help center](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work), [usage limit best practices](https://support.claude.com/en/articles/9797557-usage-limit-best-practices)).

### How the limits work

| Limit | How it works | Where to see it |
| --- | --- | --- |
| Session | Resets every five hours; the window starts with your first message (send it at 10:00 and it runs until 15:00). Each plan's allowance is a multiple of Pro's (Plans & pricing). Verified Ultra accounts have none: no Current session bar means the account is verified ([Ultra plan](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan)) | Settings > Usage: bar and time left |
| Weekly | One limit across all models on paid plans. Resets at a fixed time assigned to your account, with the full allowance each cycle. It adds up across sessions and locks you out until it resets, even if the current session has room left, so it is often the real limit | Settings > Usage: bar and reset time |
| Fable | Fable use counts toward the weekly limit and draws it down faster; Max and Ultra also show a separate weekly Fable bar (which plans include Fable: Plans & pricing) | Settings > Usage |
| Length (context window) | How much one conversation can hold; up to 1M tokens on the newest models on paid plans; 500K or 200K on others | Per conversation |

- **No published numbers.** Anthropic doesn't state limits in tokens or messages, and may limit usage in other ways (e.g. weekly or monthly caps, or by model or feature).
- **Claude Code's five-hour limits doubled** on 6 May 2026 for Pro, Max, Team and seat-based Enterprise ([Anthropic](https://www.anthropic.com/news/higher-limits-spacex)).
- **Team limits are per member**, so one person running out doesn't affect anyone else.
- **Past the limit:** wait for the reset, or buy usage credits (Pro, Max, Ultra, Team, seat-based Enterprise), which bill at API rates.
- **Know your own costs:** note the session and weekly percentages before and after typical tasks. It's the only way to learn what your work actually costs.

### What uses up your limits

Anthropic lists: conversation length and complexity, attached files, the features you use, the model, and the effort level. Long chats that trigger automatic context management use more of your limit than a fresh chat.

- **Surface:** a single Cowork task or Claude Code debugging session can use far more tokens than chat, because each turn carries file contents, tool calls and multi-step reasoning.
- **Default model:** Anthropic's [Enterprise consumption guide](https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide) calls it one of the most direct levers, because the default is what people end up running. On API plans, Claude Code's costs page notes that unexpectedly high spend usually traces back to long sessions that were never cleared, or to Opus left as the default.
- **Thinking:** thinking tokens bill as output, and default thinking can run to tens of thousands of tokens per request on some models.
- **Memory:** its token cost isn't published. It likely adds a little context per chat but saves re-explaining, so keep it on and pruned.

### Habits that stretch your limits

#### Chat and Cowork

- **Match model and effort to the task** (the 10 rules and Models, effort & thinking).
- **Paste only what's relevant.** Excerpts beat whole documents; attach files only when Claude needs their contents, and don't re-upload the same files to new chats.
- **Combine related questions** into one message and refer back to earlier context instead of repeating it. Use projects for anything you reuse: project content is cached and counts less against your limits when reused, though caches expire after inactivity ([usage limit best practices](https://support.claude.com/en/articles/9797557-usage-limit-best-practices)).
- **Summarise before switching.** For a long single-topic chat, ask for a compact summary and continue in a fresh chat; start a new chat when a long one nears your limit.
- **Keep any local Cowork folder lean**; Claude reads it for context before tasks.

#### Claude Code

| Habit | Why |
| --- | --- |
| `/clear` between unrelated tasks | Stale history is billed on every turn; `/clear` is free |
| `/compact Keep: <decisions>` when you need continuity | Summarises history, but is itself a large request; run it while the cache is warm |
| Leave idle compaction on (terminal) | A 200K+ token conversation idle for about 54 minutes is compacted before its one-hour cache expires, so the next message doesn't reprocess it all; `"idleCompaction": false` (v2.1.290+) or `/config` turns it off ([changelog](https://code.claude.com/docs/en/changelog), [settings](https://code.claude.com/docs/en/settings-reference)) |
| Start fresh instead of resuming an old chat (Pro and Max, v2.1.304+) | Claude Code warns when resuming an inactive conversation would use a noticeable share of your 5-hour limit. Start a new conversation instead; Claude can look up the old one if you refer to it |
| Move workflows into skills | Skills load only when used |
| Prefer CLIs over MCP; disable unused servers | Less tool overhead |
| Pre-filter logs and test output with hooks | Tens of thousands of tokens become hundreds |
| Delegate noisy work to sub-agents | Only a summary returns to the main context |
| Use plan mode, and press Esc early | Stops expensive wrong paths |
| Save state to a file, then `/clear` | Makes context disposable |
| Check `/usage` and `/context` | `/usage` flags behaviours behind 10% or more of recent usage, such as long context or cache misses, each with a one-line fix applied with `f` (v2.1.305); from v2.1.299 it also warns about max effort, workflows, always-on context and large tool results ([manage costs](https://code.claude.com/docs/en/costs)) |
| /model opusplan | Opus for planning, Sonnet for execution; Opus uses meaningfully more of your quota, so Sonnet suits routine work (Models, usage and limits in Claude Code) |
| Switch off background requests you don't need | Turn prompt suggestions off; set CLAUDE\_CODE\_GOAL\_CHECKIN\_MINUTES to 0 to stop goal check-ins; set crossSessionInbound to hold so cross-session messages wait instead of arriving as new turns (Manage costs) |

#### API

- **Prompt caching:** put stable content (tools, system prompt, documents) first; rates and lifetimes are in Plans & pricing, and how effort changes affect the cache is in Effort levels.
- **Batch API** for non-urgent work (Plans & pricing).
- **Cap `max_tokens`** and ask for concise output formats.
- **Long agentic runs:** see the docs for task budgets and tool search (deferred tool loading).

### Timing

- **No official page names peak hours** for chat or Cowork. On 6 May 2026 Anthropic doubled Claude Code's five-hour limits and removed Claude Code's peak-hour limit reduction for Pro and Max ([Anthropic](https://www.anthropic.com/news/higher-limits-spacex)).
- **Use the reset:** start big jobs right after your 5-hour window resets, and keep an eye on the weekly bar.
- **Session starter (inference from the first-message rule, not an Anthropic tip):** the 5-hour period starts when you send your first message and resets in full five hours later ([help center](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)). If your hours are fixed, a short message sent before work starts (for example a scheduled task asking for a one-word reply) moves the reset into your working day, so you can get more than one fresh window across it. It adds no weekly usage, so it helps only if you hit the 5-hour limit before the weekly one. No official page says whether scheduled runs count toward limits or addresses the practice, so check your usage bar after trying it.

### Worst habits

Beyond breaking the 10 rules (Start here):

1. Returning after a break to a huge session: a cache miss reprocesses the full context.
2. `/compact` when `/clear` would do.
3. A bloated CLAUDE.md, long project instructions or long preferences.
4. Leaving every connector and MCP server on "just in case".

## Benchmarking your own setup

Last verified 6 November 2026. Published benchmarks use different methods across releases, so the reliable way to choose a model, effort and thinking setting per kind of work is to measure on your own tasks. Claude Code in headless mode returns exact cost, duration, turns and the result for every run.

### Why not just use published benchmarks

- **Different benchmarks per launch,** mostly at one effort level (usually Max, sometimes XHigh), so you can't line models up on one test at the levels you'd use day to day.
- **Anthropic's advice:** its [model-selection docs](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model) say to build evaluations specific to your use case, with your actual prompts and data.
- **A useful principle:** more capable models often cost less per task, especially at lower effort, because they need fewer turns. Only your own runs show whether that holds for your work.

### Why Claude Code headless

- **Exact numbers:** one command returns total cost, duration, turn count and the result as JSON.
- **Uses your subscription;** the API bills separately per token. On a subscription the cost figure is an API-equivalent estimate, but it's consistent between runs, which is what a comparison needs.
- **Trade-off:** Claude Code adds its own system prompt and tool definitions, so results transfer imperfectly to chat and Cowork. Validate the winner on one or two real chat or Cowork tasks by comparing the Settings > Usage percentages.

### Set up a clean bench

1. **Install Claude Code** with the native installer and sign in with your Claude account (Setup & settings). Check `claude --help` for the flags below.
2. **Pin the version.** The native install auto-updates; record `claude --version` once per phase and note any change next to each run.
3. **Make an inputs folder per benchmark** (e.g. `C:\bench\_inputs\B1`). Every run copies from it into a fresh run folder, so each run starts identically.
4. **Keep runs isolated.** No `CLAUDE.md`, skills or MCP settings in the bench folder unless a test needs them. User-level settings, synced plugins and account connectors can still load: use `--strict-mcp-config` on every run, set `syncClaudeAiPlugins` to `false` on the bench machine, consider `--bare` (skips that auto-discovery, but needs an API key and API billing), and never run `/effort` interactively there.
5. **Run heavy tests early in your usage window.** Fable and high-effort runs use a lot of plan usage.

### Run a test

Put the prompt in `prompt.txt` in the inputs folder (avoids shell quoting problems). PowerShell example:

```
Copy-Item C:\bench\_inputs\B1 C:\bench\R01 -Recurse; cd C:\bench\R01
Get-Content prompt.txt -Raw | claude -p --model <model-id> --effort <level> --max-turns <cap> --permission-mode acceptEdits --strict-mcp-config --output-format json | Out-File result.json -Encoding utf8
```

- **Never let a run stall:** add `--allowedTools` with only the tools the task needs.
- **Check command:** each benchmark gets one (run the tests, run the query, diff against expected output) that prints a short pass/fail summary.
- **Record** `total_cost_usd`, `duration_ms`, `num_turns`, token usage and the result, plus the check output.

### Method

1. **Context packs.** In each project where real work happens, generate a short summary of that work (prompt below).
2. **Choose benchmarks.** One per distinct workload, at most three. Write the exact prompt, input files, expected answer or checks, a 1–5 rubric and a turn cap before any runs, so scoring can't drift toward a model you already know. Lock them.
3. **Screen.** One run per cell: the newest model in each tier only, minus any you've excluded; effort Low, Medium, High (Models › Thinking shows which models use effort levels). Skip any cell clearly dominated by a cheaper, better one.
4. **Refine.** The top three cells plus the cheapest near-miss get two more repeats each. Try XHigh only on the best model, and only if it's still below the best quality.
5. **Report.** Per benchmark: mean quality, spread, cost, tokens, turns, time and quality per dollar. One recommended setting per workload, plus a cheaper fallback.

**Queue order:** always run the single most informative pending cell next: likely winners first, then cells one step around the current leader, then long shots. Re-rank after every result, stop testing a model once two of its cells are dominated, and slot new models in when they ship.

**Feature tests** (connectors, skills, project instructions): only when a real workload depends on the feature. Run the top two cells with it on and off, two repeats each. Keep connectors read-only with the same config every run (`--mcp-config` plus `--strict-mcp-config`), and record tool calls and errors, because tool results can dominate token use. Put skills or `CLAUDE.md` in the inputs folder only for the "on" runs.

**Accuracy rules**

- A broken run (error, harness failure, a cap hit because of a bug) is marked invalid and rerun, never counted.
- Score blind, against the pre-written checks and rubric, not against other runs; judge each output before you see which model and setting produced it.
- Compare cost, not raw token counts, across model generations.
- Never compare scores across different benchmarks.
- Treat single runs as directional; run promising cells 2–3 times before changing defaults.

**Budget and pace** (author's estimates, not official figures): at API-equivalent prices a run costs from under $0.50 (Haiku 5.5) to $8 (Fable 5.1), about $30–60 per benchmark, plus a coordinating chat of about 20–40K tokens per test. At 1–2 tests a week, one benchmark takes about 10–20 weeks, so order the queue to get useful answers early, and expect new models mid-study. Memory saves are best-effort, so export a CSV of results at the end of each phase and treat it as the source of truth.

### Optional: a benchmark hub project

A Claude Project with memory can run the whole method for you: it keeps a ledger, decides every next step, and you only run commands and paste results back. It asks one question up front, which models to exclude, and accepts `exclude <model>` or `include <model>` later. Use Opus 5.5 at Medium for setup, scoring and reports, and Sonnet 5.5 at Medium for routine runs.

**Context pack prompt** (run in each existing project):

```
Build a context pack for a model-benchmarking project, using this project's memory and past chats. Search past chats if memory is thin. Output only the block below, 250 words max. Only include things I actually said or did; write "unknown" rather than guessing. Leave out personal, financial or health details.

CONTEXT PACK: [project name]
- Work types: the kinds of tasks I do here, most frequent first
- Typical task: one concrete, representative example, with its size (files, lines, query complexity)
- Tools: where the work runs, the models/effort I usually use, and any connectors (incl. custom), skills or project instructions the work depends on
- Quality bar: what "good output" means here
- Pain points: where Claude has struggled or cost too much
- Existing benchmarks/results: any model or effort comparisons already done here, with numbers
- Reusable test material: files, queries or prompts that could become a fixed benchmark
```

**Hub project instructions** (template):

```
You are my model benchmark hub. Goal: find the best model + effort + thinking setting for each type of work I do, measured on quality, cost, tokens, turns and time. You make every decision yourself; I only run commands and paste results back.

AUTONOMY
- The only question you ever ask is the one-time model exclusion question in START. Otherwise decide from the ledger and project files; if something is missing, state your assumption in one line and carry on.
- Start every reply with the session type (setup / run / scoring / report). Setup, scoring and report sessions run on Opus 5.5; say in one line if the next chat needs a different model.

WHERE TESTS RUN
- Claude Code headless, signed in with my subscription. Each run gets a fresh folder copied from the benchmark's inputs folder.
- Use the current model IDs of the newest model in each tier; never queue superseded versions.
- Give me exact commands: prompt from prompt.txt, --model, --effort, --max-turns, --permission-mode acceptEdits, --strict-mcp-config, --output-format json, plus --allowedTools when shell commands are needed.
- Write a check command per benchmark that prints pass/fail. I paste back result.json and the check output.
- Record the Claude Code version once per phase.

STATE (memory)
- Keep one memory file, "model-benchmark-ledger", read at the start of every chat and saved after every change: benchmarks (prompt, inputs, checks, rubric, turn cap, feature config), grid with each cell's status, one line per run, excluded models, phase, next step. Collapse finished cells to averages. Give me a CSV backup at the end of each phase.

PHASES, FEATURE TESTS, QUEUE ORDER, ACCURACY RULES
- Follow the method: choose and lock benchmarks; screen low/medium/high per model; refine the top 3 + cheapest near-miss with 2 repeats; report one setting + fallback per workload.
- Feature tests only for features a real workload depends on; top 2 cells on vs off.
- Always offer the single most informative pending cell next and say why in one line.
- Invalid runs are rerun, never counted; compare cost, not raw tokens; never compare scores across benchmarks.

TOKEN ECONOMY
- Replies of 10 lines or fewer, plus command blocks. Don't restate the ledger.

START
- Ledger empty: ask "Any models to exclude from testing?" once, save the answer, read the context packs, build the ledger, lock the benchmarks and give me the first run.
- Ledger exists: state the phase and runs done/left in 3 lines, then give me the next run.
```

## Plans & pricing

Last verified 16 November 2026. Per week, Max and Ultra buy about the same usage per dollar as Pro; Ultra (formerly Max 20x) adds no 5-hour limit for verified accounts rather than more usage per dollar. Team weekly multiples aren't published.

### Plans: per-session usage vs price

Usage is each plan's 5-hour session allowance as a multiple of Pro's. "Usage per $" takes Pro monthly as 1.0. US prices, excluding tax; pricing, currency and tax vary by region ([plans & pricing](https://claude.com/pricing)).

| Plan | Price | Session usage vs Pro | Usage per $ | Fable | Source |
| --- | --- | --- | --- | --- | --- |
| Free | $0 | Under 0.2× (Pro is at least 5× Free) | — | No | [plans & pricing](https://claude.com/pricing) |
| Pro | $20/mo ($17/mo annual, $200 billed up front) | 1× | 1.0 (1.18 annual) | Usage credits | [Pro plan](https://support.claude.com/en/articles/8325606-what-is-the-pro-plan), [plans & pricing](https://claude.com/pricing) |
| Max | $100/mo, monthly only | 5× (also 5× per week) | 1.0 | Included | [Max plan](https://support.claude.com/en/articles/11049741-what-is-the-max-plan) |
| Ultra (formerly Max 20x) | $200/mo, monthly only | No 5-hour limit for verified accounts (unverified accounts get a temporary limit); 10× Pro per week | 1.0 per week | Included | [Ultra plan](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan) |
| Team Standard | $25/mo monthly, $20/mo annual | 1.25× | 1.0 (1.25 annual) | Usage credits | [Team plan](https://support.claude.com/en/articles/9266767-what-is-the-team-plan) |
| Team Premium | $125/mo monthly, $100/mo annual | 6.25× | 1.0 (1.25 annual) | Included | [Team plan](https://support.claude.com/en/articles/9266767-what-is-the-team-plan) |

- **Fable access:** available on all paid plans, but included only on Max, Ultra, Team Premium and Enterprise premium seats, up to 50% of the weekly limit and counting toward it; on Pro and standard seats it runs on usage credits ([Fable on your plan](https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan)). Seeing Fable in the model menu doesn't mean it's included. Fable 5.2 needs Claude Code v2.1.321 or later; on Enterprise it stays off until an admin enables it, and seven days after launch it's added to roles that already have a Fable model unless an admin opts out (same page).
- **Annual billing** gives about 18–25% more usage per dollar on Pro and Team. Team Premium on annual billing costs the same as Max but gives 6.25× instead of 5×; Team needs at least two members.
- **Not in the table:** Team weekly limits and Fable's faster drain, so real capacity can differ from these ratios. Your model, effort, chat length, attached files and tools decide how many tasks fit in an allowance (Usage & limits).
- **Usage credits** on Pro, Max, Ultra, Team and seat-based Enterprise bill at API rates once included usage runs out; credits bought from 7 December 2026 expire 12 months after purchase, while earlier ones don't expire ([manage usage credits](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans)).
- **Monthly API credits (from 7 October 2026 for Max and Team):** Max includes $100 a month, Ultra $200, and Team $20 per Standard and $100 per Premium seat, pooled and capped at $500, for your own apps and agents on the Claude Platform, on any model. Claim them by linking a Claude Console organization under Settings > Billing (Max, Ultra) or Organization settings > Billing (Team). Unused credits expire at the end of each billing cycle. They don't cover interactive Claude Code or extra usage ([monthly API credits](https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans), [release notes](https://support.claude.com/en/articles/12138966-release-notes)).
- **Enterprise:** $20 per seat a month plus usage at API rates, billed annually, 20-seat minimum (plans & pricing page). Spend controls from 28 October 2026: pooled group budgets give a group one monthly budget, and a member stops at whichever runs out first, the group's or their own; billing admins get alerts at 50%, 75%, 95% and 100%. Smart reports group a sample of transcripts into workstreams with spend per workstream, and in-app surveys collect feedback. From 6 November 2026, project tags (beta) let eligible organisations tag projects with a cost code and see spend by tag under Organization settings > Usage > Spend by project; Claude Code needs `attributionProject` in settings.json (v2.1.305 or later) ([track spend by project](https://support.claude.com/en/articles/18251257-track-spend-by-project-with-tags)). Budgets and reports ([announcement](https://claude.com/resources/articles/smart-reports-surveys-pooled-budgets)).
- **Startups (from 6 October 2026):** startups founded in the last five years or funded in the last two can get a free year of Team with up to five Premium seats (if new to Team) and a one-time $1,000 API credit; new applications are closed for now (cohort full) ([announcement](https://claude.com/resources/articles/were-expanding-the-claude-startups-program-to-help-founders-build)). Verified nonprofits on Team get about 90% off seats in low- and middle-income countries ([announcement](https://claude.com/resources/articles/expanding-claude-for-nonprofits)).
- **Mythos** is limited-access (Project Glasswing and the Cyber Verification Program for qualifying security professionals), not a public plan option.
- **Claude Marketplace:** from 4 November 2026 it adds partner agents and products in security, developer infrastructure, creative and productivity (such as Datadog, Netlify, Asana, Glean and Zoom); eligible Enterprise customers can apply part of their committed Anthropic spend to them ([announcement](https://claude.com/resources/articles/new-agents-and-products-claude-marketplace)).

### API token prices

Per million tokens, from Anthropic's [pricing page](https://platform.claude.com/docs/en/about-claude/pricing). Agentic and coding work is mostly cache reads, so that column usually matters most.

| Model | Input | Output | Cache read |
| --- | --- | --- | --- |
| Haiku 5.5 (prompts up to 100K / over 100K) | $0.10 / $0.50 | $0.50 / $2.50 | $0.01 / $0.05 |
| Haiku 4.5 | $1 | $5 | $0.10 |
| Sonnet 5.5 | $2 | $10 | $0.10 |
| Sonnet 5 | $2 | $10 | $0.20 |
| Sonnet 4.6 | $3 | $15 | $0.30 |
| Opus 5.5 | $4 | $20 | $0.20 |
| Opus 5.5 fast mode (out of research preview from 15 Oct 2026; also on Claude Models on Google Cloud and Microsoft Foundry) | $8 | $40 | — |
| Opus 5 / 4.8 / 4.7 / 4.6 | $5 | $25 | $0.50 |
| Fable 5.2 (from 9 Nov 2026) | $8 | $40 | $0.20 |
| Fable 5.2 fast mode (also on Claude Models on Google Cloud and Microsoft Foundry) | $16 | $80 | — |
| Fable 5.1 | $10 | $50 | $0.25 |
| Fable 5 | $10 | $50 | $1.00 |

- **Cache reads** cost 0.1× the input price on most models, 0.05× on Opus 5.5 and Sonnet 5.5, and 0.025× on Fable 5.2 and 5.1. On cache-heavy work, Sonnet 5.5 costs half as much as Opus 5.5 (its cache reads were halved to $0.10 on 7 October 2026, per the release notes); Fable 5.2's cache reads cost the same as Opus 5.5's, though its input and output cost twice as much.
- **Prompt caching:** the default cache lifetime is 5 minutes, with a 1-hour option; writes cost 1.25× the input price for 5 minutes, 2× for 1 hour. Put stable content (tools, system prompt, documents) first ([prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)).
- **Batch API:** 50% off input and output for non-urgent work; it stacks with caching ([batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)).
- **Tokenizers differ:** the 4.7+ tokenizer produces about 30% more tokens for the same text (Haiku 5.5 vs Haiku 4.5 included), so compare cost per task, not tokens.
- **Haiku 5.5 has a prompt-length tier:** prompts over 100K tokens cost 5× its base rates. It is the only current model priced this way.
- **Fast mode:** Fable 5.2 has fast mode from launch (up to 2.5× faster output, no beta header; Mythos fast mode is limited to Verification Program organisations). Opus 5.5 also has fast mode ([fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode)).
