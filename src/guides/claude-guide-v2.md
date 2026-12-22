# Claude Usage Guide

*How to set up and use Claude so that you get more out of the plan you have. The Leverage Point Co*

**Last updated:** 2026-12-22

## About this guide

A best-practice guide to setting up and using Claude across the apps, Cowork, Claude Code and the API. Facts (models, prices, limits, defaults) come from official Anthropic pages; claims found only in third-party sources are labelled as such. The official pages are re-checked weekly. Each section shows when it was last verified.

Made by an industrial engineer who builds data systems for a living. Not affiliated with Anthropic.

| Section | What it covers |
| --- | --- |
| Start here | The 10-step setup, the rules that matter most, and what to try when something goes wrong |
| Setup & settings | Instruction layers, templates, settings checklist, Incognito, notes files, Claude Code and CLAUDE.md, scheduled tasks |
| Surfaces | Chat vs Cowork vs Claude Code and the other surfaces, artifacts, cloud vs local, keeping your computer awake, Claude Tag, Duet, Science, Personal Finance, Meetings, computer use and browsers, voice and mobile |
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
   - Sonnet 5.6 at Medium for everyday work.
   - Opus 5.6 at Medium for complex, multi-step work.
   - Haiku 5.5 at Low or Medium for quick answers.
   - Fable 5.2 at High only when Opus 5.6 falls short.
3. **Pick effort deliberately.** Each model's recommended effort is marked "Default" in the Effort menu, and lower effort stretches your usage further. Defaults differ between the apps, Claude Code and the API (table in Models, effort & thinking), so set effort explicitly in automation.
4. **Write short account and Cowork instructions once**: role, answer style, the one-chat-one-task rule. They load in every chat or Cowork session; templates are in Setup & settings.
5. **Connect only the connectors you use**, and switch them, web search and Research off in chats that don't need them.
6. **Use Projects for recurring work**, with short instructions and only the files you actively use. Standing context (account and project instructions, project files, CLAUDE.md) loads every turn.
7. **Keep memory on and prune it.** Use Incognito for one-off questions.
8. **Turn repeated procedures into skills** and install plugins for bundled workflows, from trusted sources only.
9. **Use the right surface.** Chat for questions and drafts, Cowork for multi-step work on files and apps, Claude Code for code, scheduled tasks for recurring jobs, and a project coordinator for a goal that keeps producing new tasks (Extensions › Projects).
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

## When something goes wrong

| What you see | Likely cause | Try first |
| --- | --- | --- |
| You hit the 5-hour limit most days | Long chats, high effort, or agentic work for small questions | New chat per task, effort down one level, big jobs just after a reset |
| You hit the weekly limit | Total volume, not pacing | A lighter model for routine work, fewer scheduled runs; then a free reset or credits (Usage & limits) |
| The answer is wrong although Claude had the facts | The model isn’t capable enough | Move up one model |
| Files skipped, checks missing, work stopped early | Too little effort | Raise effort one level |
| Long-winded, over-checked or out-of-scope work | Too much effort, or a vague request | Lower effort; state the scope and the length |
| Claude ignores your instructions | Too many, vague or conflicting lines | Cut them to what is specific and checkable (Setup & settings) |
| Claude forgets earlier decisions | They’re in another chat, or lost in a very long one | Put them in project instructions, or say “Remember: ...” |
| Results differ each time | The method lives in your head | Turn it into a skill |
| A scheduled task stalls or skips a step | A tool is waiting for approval | Check the task’s approval setting and connectors |

Causes and fixes here are this guide’s advice, drawn from the sections below.

## Setup & settings

Last verified 11 December 2026; settings paths, permission modes and scheduled-task usage checked 22 December. How to set up instructions, settings, files and Claude Code so Claude adapts to you with the least standing context. Which surface to use is in Surfaces.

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

The model menu next to the send button sets the model, the effort and, where a model offers it, thinking. You can change them at any point. The suggested effort is marked Default or Recommended. **Check the level before a big job:** the menu shows the level in use, and anything above the suggested one uses your limits faster. Which to choose is in Models, effort & thinking.

### Where each setting lives

Names and locations change; type the setting's name into Settings search if it has moved.

| Setting | Where |
| --- | --- |
| Instructions for Claude | Settings > Your Claude (Settings > Account in the older layout) |
| Cowork global instructions | Part of Instructions for Claude in the new Claude experience; Settings > Cowork > Global instructions in the older layout |
| Memory | Settings > Your Claude (Settings > Memory in the older layout): Generate memory from chats, Search and reference chats, sensitive topics, import and export. For one chat: + menu > Memory, before the first message |
| Capabilities: code execution and file creation (also shown as Create and edit files), network egress, artifacts, computer use, saved logins, Meetings | Settings > Capabilities |
| Connectors | Plugins page in the sidebar (called Customize until your account gets the rename); per chat from the + menu > Connectors |
| Plugins and skills | Plugins page in the sidebar (formerly Customize); use a skill from the + menu or by typing / |
| Design systems | Settings > Capabilities > Manage next to Design systems (or Settings > Design systems if it isn't listed there) |
| Privacy: model training, shared chats, export of your data | Settings > Privacy |
| Extensions / Developer (local tools and MCP servers) | Desktop app only |
| Keep computer awake | Desktop app: Settings > Desktop app > Keep computer awake (Settings > This computer > System in the older layout; desktop scheduled tasks docs) |
| Storage | Desktop app: Settings > Storage (v3.1623.0); also /storage in Cowork and Code |
| Usage | Settings > Usage |
| Permission mode | Message box, in Cowork and the merged experience: Auto or Manual (see More on specific settings) |
| Account security | Settings > Account: two-step verification (set up in a browser; Free to Team), devices you are logged in on, apps you signed in to with Claude |
| Appearance and language | Settings > Appearance (Settings > General in the older layout): theme, interface and response fonts. Language: profile icon > Language |
| Wellbeing | Settings > Wellbeing (Time and focus, and Reflect, in the older layout): break reminders, quiet hours, monthly recap; Free, Pro, Max and Ultra |
| Voice | Settings > Capabilities > Voice, or Settings > General > Voice; on mobile Settings > Voice and dictation |
| Quick entry and Quick write | Desktop app: Settings > Desktop app (Settings > System in the older layout) |
| Switch models when a message is flagged | Settings > Capabilities: on moves a flagged message to another model; off pauses the chat so you can edit it |
| Import | Desktop app: Settings > Import moves history, skills and local MCP servers from a Claude third-party deployment. ([desktop changelog](https://claude.com/docs/cowork/changelog)) |
| Release channel | Desktop app: choose Stable (default; fewer, more-tested updates) or Latest (a new version about once a day), from 17 November 2026; the release notes give no settings path (help-center release notes) |
| Styles | Chat composer until the style menu is removed; migrated styles are under Customize > Skills |

### Account settings checklist

| Setting | Best practice | Why |
| --- | --- | --- |
| Styles | Writing style only. Styles are moving to skills: switch on the migrated ones you want in Customize > Skills | Keeps instructions short |
| Memory | Review the stored topics in Settings > Your Claude and delete anything wrong or stale. Tell Claude what to remember or forget (applies from the next conversation), and say what you want remembered at the moment you decide it: "Remember: we chose X because Y" | Stale entries mislead; Claude doesn't reliably infer which decisions matter |
| Memory: sensitive topics | Leave off unless you need it | Not needed for most work |
| Search and reference past chats | On if you continue work across chats | Avoids re-pasting context |
| Generate memory from chats | On for continuity. Turning it and chat search off gives fully fresh chats | Trade-off: continuity vs fresh context |
| Web search | Off in chats that don't need current info. The merged chat-and-Cowork experience has no toggle: tell Claude not to search | Tools are token-intensive |
| Deep research | Only for real research questions (+ menu > Research, or /deep-research in the merged experience; paid plans) | Runs many searches, always on Opus 5.5 whatever model the chat uses, and calls connectors without asking each time |
| Code execution and file creation | On | Needed for files, skills and automatic context management in long chats |
| Default design system | Set one if you make decks or designs. Admins may control it | Claude doesn't re-derive a look each time |
| Wellbeing (Reflect, Time and focus) | Optional: monthly usage recap, break reminders and quiet hours; availability varies by plan |  |
| Two-step verification | On, unless you sign in through company single sign-on | Your account reaches every app you connect |
| Network egress (under code execution) | Leave at package managers only | Lets Claude install tools without opening the sandbox to the whole internet; off by default on Enterprise |
| Permission mode | Manual when a task can send, change or delete something that matters; Auto for the rest | Auto keeps working without asking about each step |

### More on specific settings

- **Permission modes:** Auto (rolling out as the default on Pro, Max, Ultra and Team) works without asking about each step; Manual (the default on Enterprise) asks before each action. Team and Enterprise owners can also allow or block Skip all approvals ([Cowork and chat are one Claude](https://support.claude.com/en/articles/16761823-claude-cowork-and-chat-are-one-claude), [Team setup](https://support.claude.com/en/articles/18342806-set-up-and-manage-the-new-unified-claude-experience-for-your-team-organization)).
- **Browser sign-ins and codes:** during a browser task, PINs and API keys go in a secure form instead of the chat. Saved logins (beta; Pro, Max and Ultra in the US) let Claude sign in for you: keep Ask every time rather than Always allow, because scheduled tasks can use Always allow logins and Anthropic then holds the key; saved passwords expire after 90 days ([save logins](https://support.claude.com/en/articles/19073289-save-logins-so-claude-can-sign-in-for-you)).
- **Privacy:** decide deliberately whether your chats may be used for model training, especially if you work with company data.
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
- Remove tasks you no longer need. On Enterprise, retention cleanup of scheduled-task runs is rolling out from December 2026, oldest runs first (Enterprise setup article).
- **Check the approval setting** before relying on a task that writes, sends or deletes. Tasks Claude creates for you default to Automatically approve where your organisation allows it: they pause only when something looks unsafe. A tool set to ask makes the run wait for you; a tool whose own server requires a person is skipped ([desktop changelog](https://claude.com/docs/cowork/changelog)).
- **Usage:** runs count against your account’s limits. The [Claude Code scheduled-tasks page](https://code.claude.com/docs/en/routines) says so for cloud scheduled tasks; the Cowork help article doesn’t mention usage either way. At your limit, runs are rejected until it resets unless usage credits are on, and a task whose model needs credits on your plan can be skipped and turned off. The shortest interval is hourly.
- **Keep runs lean:** set the task to the smallest model that does the job, name the exact sources to read, and remove connectors it doesn’t need, since connected ones are included by default.
- **Projects can have their own scheduled tasks** and memory.
- **Test by running it on demand** before relying on a new task. A scheduled task, an on-demand task and a skill are compared in Automation & safety.

## Surfaces

Last verified 18 December 2026; Duet, 3D Builds, browsers, voice and mobile checked 22 December. All surfaces share one usage pool, but agentic surfaces (Cowork, Claude Code) use far more tokens per task than chat. Plan in chat, then hand execution to an agentic surface.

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
| Claude Tag (Slack) | Team work in shared Slack channels | See below |
| Mobile app | Quick questions, voice, photos, and starting or checking Cowork and Claude Code tasks away from your desk |  |

**Rule of thumb**

- **In the merged chat-and-Cowork experience,** Claude chooses its tools itself. Ask for a quick answer explicitly, or it may reach for heavier tools. It is rolling out to Pro, Max and Ultra, with no way back. On Team it is on by default for new organisations, and since 1 December 2026 for eligible existing ones unless an owner chose Keep disabled; the separate chat and Cowork experience ends there on 1 February 2027 ([Team setup](https://support.claude.com/en/articles/18342806-set-up-and-manage-the-new-unified-claude-experience-for-your-team-organization)). Enterprise gets it where an admin turns it on. In it you can’t add files from GitHub or branch a conversation ([Cowork on web, desktop and mobile](https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile)).
- **Enterprise:** an owner turns on Chat and Cowork unified in Organization settings > Capabilities, for everyone or per role. Efficient mode (Models page) limits members to Sonnet and Haiku ([Enterprise setup](https://support.claude.com/en/articles/17444462)).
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
| Motion | Animated explainers, charts and walkthroughs | MP4 | Team and up; on by default on Team, off by default on Enterprise ([get started with Claude Motion](https://support.claude.com/en/articles/17454997-get-started-with-claude-motion)) |
| Sheets, Whiteboards | Spreadsheets with formulas across tabs that you and Claude edit in the same cells; shared boards for thinking through ideas with Claude and your team |  | All, including Free (generally available from 17 December 2026); on Enterprise, off until an owner turns them on in Organization settings > Artifacts |
| 3D Builds (beta, from 21 December 2026) | Describe an object and Claude designs a 3D model you can refine, test in a simulation (Try it) and build from parts and steps (Build it) | STL, 3MF, STEP | Pro, Max and Ultra; Team and Enterprise aren’t listed |

- **Needs** Settings > Capabilities > "Cloud code execution and file creation".
- **Usage:** artifacts that call Claude run on each viewer's own plan limits; each person connects their own apps.
- **3D Builds in practice:** ask for it in a chat, or pick it from Artifacts > +. Give the purpose, the sizes it must fit and how you’ll make it. It uses more of your limits than a typical chat. Stress tests are estimates, one part at a time, so have a qualified person check anything that could hurt someone ([get started with 3D Builds](https://support.claude.com/en/articles/19151300-get-started-with-claude-3d-builds)).
- **Install as an app (beta):** an artifact can be installed on Mac or Windows; on Team it’s allowed by default, on Enterprise it’s off ([install an artifact](https://support.claude.com/en/articles/18516354-install-an-artifact-as-an-app)).
- **Storage:** 100 MB and 25,000 documents per artifact, whichever comes first; files people add up to 20 MB each (2 MB for SVG), 5,000 files and 1 GB in total; legacy artifacts keep 20 MB, text only (what are artifacts, seen 11 December 2026). Check for shared storage before entering sensitive data.
- **Legacy artifacts** (before 16 September 2026) still open and share, but new ones can't be made; Cowork live artifacts from before 19 August 2026 can't be edited in place.
- **Admins** switch each type on or off in Organization settings > Artifacts. Since 15 October 2026 Docs, Slides and Design are on by default on Enterprise ([admin guide](https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans)).
- **Finding and joining:** Explore (beta, from 9 December 2026, web and desktop) is a page for finding and building on artifacts coworkers have shared. From 10 December 2026 you can accept an artifact invite with your existing Claude account, even if it was sent to another email address (Claude changelog).
- **Hand off to Claude Code** (desktop, v3.1623.0): the menu under a design's name opens Claude Code with a prompt to build the design in your codebase, or gives you the prompt to paste ([desktop changelog](https://claude.com/docs/cowork/changelog)).

### Cowork: cloud or local

There's no "run in cloud" button. Where a task runs depends on how you start it and what it needs.

- **Runs in the cloud:** tasks started on the web or mobile app, and scheduled tasks. They use the files and connectors saved to your Claude account. From 6 October 2026, new Cowork tasks on Pro, Max and Ultra run in the cloud; the "only on your computer" option is gone and can't be switched back, so use Claude Code on desktop for local-only work.
- **Still needs your computer on, even in a cloud session:**
  - local folders, which a cloud session can use only while the desktop app is open;
  - local connectors, and plugins with local MCP servers;
  - computer use, and the browser built into the desktop app (the cloud browser doesn’t need it; see Browsers and computer use).
- **Memory:** shared with Cowork when it runs in the cloud; local Cowork sessions don't use it, so put essential context in Cowork instructions or files (Cowork in the cloud help article).

### Keeping your computer awake

- **Chat doesn't need it.** Cowork tasks that run on your computer stop when it sleeps.
- **Claude Desktop has keep-awake switches** (paths in Setup & settings › Where each setting lives), so local work keeps running on an idle machine. Admins can hide them with `keepAwakeEnabled` (desktop v2.7032.0; [configuration](https://claude.com/docs/third-party/claude-desktop/configuration), [desktop scheduled tasks](https://code.claude.com/docs/en/desktop-scheduled-tasks)).
- **It only stops idle sleep.** Closing a laptop lid can still sleep the machine; on Windows, change the lid action in Power Options.
- **OS fallbacks (operating-system tools, not Anthropic features):** PowerToys Awake on Windows, `caffeinate -i` on Mac.

### Browsers and computer use

| Option | What it is | Needs | Plans |
| --- | --- | --- | --- |
| Built-in browser | A browser pane in the desktop app, with its own sign-ins | Desktop app open | Paid ([built-in browser](https://support.claude.com/en/articles/16607400-use-the-built-in-browser-in-claude-cowork)) |
| Claude in Chrome | Works in your own Chrome, with your sign-ins | Chrome open, extension installed | Paid ([get started](https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome)) |
| Cloud browser (beta) | Runs on Anthropic’s servers | Nothing on your computer | Pro, Max and Ultra ([cloud browser](https://support.claude.com/en/articles/18442783-use-the-cloud-browser-in-claude)) |
| Computer use (beta) | Claude sees your screen and works in desktop apps, asking per app; view-only in browsers and trading apps, no typing in terminals | Desktop app open on macOS or Windows | Paid; off on Team and Enterprise until an owner enables it ([computer use](https://support.claude.com/en/articles/14128542-let-claude-use-your-computer-in-cowork)) |

Try a connector first, then a browser, then computer use: each step down is slower and gives Claude wider access. The order is this guide’s advice.

### Claude Tag (Slack)

- **How it works:** tag @Claude in a Slack channel and hand it work. It splits the task into stages, works through them with the tools your organisation has given it, and posts results in the thread.
- **One Claude per channel,** shared by the team: anyone in the channel can see its work and continue a task someone else started. Commits and pull requests show the Claude GitHub App as the author.
- **Access:** Team and Enterprise, no per-seat charge. An owner pairs the Slack workspace and controls who can use it, which GitHub access it gets (read-only is possible) and whether it may join channels shared with other organisations (off by default). Actions that need approval show you a private Allow once / Deny card ([Claude Tag overview](https://claude.com/docs/claude-tag/overview)).
- **When to use it:** team work in shared channels. Personal work on your own files belongs in Cowork or Claude Code.

### Claude Duet

- **What it is:** a separate app, launched 21 October 2026, where Claude works as a proactive agent: a morning brief, ongoing monitoring of connected apps, and delegated tasks in one ongoing thread, plus separate channels that share its memory. It runs on its own virtual machine with a browser, so your devices can be off ([announcement](https://claude.com/resources/articles/claude-duet)).
- **Access:** Pro, Max, Ultra and Team, in supported countries; Enterprise by request. On iOS, Android and claude.ai. On Team, an owner controls it in Organization settings > Products > Claude Duet. It carries over memory, skills, plugins and connected apps from your Claude account and can search your past chats ([get started](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)).
- **Cost and model:** included at no extra cost, on your plan's shared limits. What Duet does by itself (morning brief, check-ins) counts toward the weekly limit but not the 5-hour one ([how limits work](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)). From 21 December 2026 you can choose the model and effort for chats and tasks you start, in Duet’s Settings (on Team and Enterprise where the organisation allows it); briefs, check-ins and scheduled tasks use Duet’s own defaults ([get started](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)).
- **Safety:** it asks before sending messages, paying, signing or deleting; some actions, such as trading securities or moving money between accounts, are off-limits even with approval. You can't watch or take over its browser; passwords go into a separate form on your device.
- **Connected apps:** shared with your Claude account, so switching an app off in either turns it off in both; what Duet learned from an app stays until you reset its memory. Purchases use a one-time card from Link, limited to one merchant and amount ([safety, privacy and security](https://claude.com/resources/articles/claude-duet-safety-privacy-and-security)).
- **When to use it:** personal monitoring and errands across your apps. Work on your own files still belongs in Cowork or Claude Code.

### Claude Science (beta)

- **What it is:** a workbench for scientific research inside Claude on web and desktop. You describe a research task; Claude writes and runs code in a sandbox, pulls data from scientific databases, can use your own compute clusters, and saves results as versioned artifacts with a provenance record ([get started](https://support.claude.com/en/articles/16563838-get-started-with-claude-science)).
- **Access:** beta on Pro, Max, Ultra, Team and Enterprise; macOS 13+, Windows 11 x64 and Linux x64. On Team and Enterprise an Owner turns it on in Organization settings > Claude Science, except on the Team plan for scientists, where it's on by default ([product page](https://claude.com/product/claude-science)).
- **When to use it:** long, auditable data analyses and research workflows. General file and document work still belongs in Cowork; code projects in Claude Code.

### Personal Finance (beta)

- **What it is:** a hub in Claude's sidebar, launched 5 November 2026. You sign in to your bank yourself through Plaid to connect bank and card accounts, then ask about spending, balances and fees. Access is read-only: it can't move, manage or invest money ([announcement](https://claude.com/resources/articles/introducing-personal-finance-in-claude)).
- **Access:** rolling out in beta on Pro, Max and Ultra in the US.

### Claude Meetings

- **What it is:** add Claude to a Google Meet call as a visible participant that takes notes, answers questions and builds artifacts during the call. It saves a transcript, summary and screen descriptions, not audio; check that everyone agrees to being transcribed ([use Claude Meetings](https://support.claude.com/en/articles/18325154-use-claude-meetings)).
- **Access:** rolling out in beta from 12 November 2026 on Team and Enterprise, in Claude and Claude Desktop ([release notes](https://support.claude.com/en/articles/12138966-release-notes)). Owners manage it under Organization settings > Products > Claude Meetings (beta): on by default on Team, off by default on Enterprise; not available to ZDR, HIPAA-ready or CMEK organisations. Auto-join is in Settings > Capabilities > Meetings > Auto-join.
- **Usage:** notes, transcripts and answers that don't use connected tools are included; connected-tool use counts toward your own usage. Docs and whiteboards made in a meeting are free through 10 February 2027.

### Voice, mobile and desktop shortcuts

- **Voice mode:** spoken conversations on all plans, without Fable; Free gets one connected tool. On Pro, Max, Ultra and Team, Claude can make or update docs, decks and sheets while you talk (beta, from 11 December 2026). Voice counts toward your limits ([voice mode](https://support.claude.com/en/articles/11101966-use-voice-mode)).
- **Quick entry (Mac, all plans):** double-tap Option to ask Claude from any app ([quick entry](https://support.claude.com/en/articles/12626668-use-quick-entry-with-claude-desktop-on-mac)).
- **Quick write (beta; Free, Pro, Max and Ultra):** dictate or have Claude write at the cursor in other apps, with Right Command on Mac or Right Ctrl on Windows and Linux; requests count toward your limits ([quick write](https://support.claude.com/en/articles/18981055-use-quick-write-in-claude-desktop)).
- **Desktop keys:** Cmd/Ctrl+K searches your chats. In the Code tab, Cmd+/ lists every shortcut.
- **Phone:** Siri, Shortcuts, Lock Screen and Action button on iPhone; widgets on both; actions in phone apps such as messages, calendar and maps ([iOS apps](https://support.claude.com/en/articles/11869619-use-claude-with-ios-apps), [Android apps](https://support.claude.com/en/articles/11869629-use-claude-with-android-apps)). On Pro, Max and Ultra, in beta: live translation between two speakers, and home-screen widgets you describe to Claude.
- **Apple Watch:** all plans, watchOS 26 or later; off by default on Enterprise ([Apple Watch](https://support.claude.com/en/articles/18637277-use-claude-for-apple-watch)).

## Extensions

Last verified 11 December 2026; connector tool access, file transfers and Projects checked 22 December. Each extension adds capability and some standing context, so add what you use and remove what you don't.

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
| Project knowledge | Files for one project | In full; switches to retrieval (RAG) as it nears the context limit | Can be large | Apps, Cowork |
| Connectors (MCP) | Live access to another service's data and actions | When enabled; deferred until used in Claude Code | Token-intensive | Apps, Cowork, Claude Code |
| Skills | Reusable instructions for one kind of task | Only when relevant to the request | Only when used | Apps, Cowork, Claude Code |
| Plugins | A bundle of skills, connectors and sub-agents (plus commands and hooks) | Skills and commands on demand; the rest as configured | Sum of its parts | Chat: skills and commands. Cowork and Claude Code: everything |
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

- **Connect only what you use**, and switch connectors off in chats that don't need them (paths in Setup & settings › Where each setting lives). They're attached to your account, so set them up once and they work on every surface that supports them.
- **Tool access** (+ menu > Connectors > Tool access, per conversation) decides how connectors load. Auto, the default, loads what the work needs. On demand loads nothing until Claude searches for it: best with 10 or more connectors, or when chats hit length limits. Always available loads everything at the start: only for a few connectors you use constantly ([tool access](https://support.claude.com/en/articles/13730515-manage-claude-s-tool-access)).
- **Files:** Claude can send files to supported connected apps and save files from them (generally available from 18 December 2026). On Team and Enterprise it’s off until an owner turns it on in Organization settings > Connectors > File transfers. It doesn’t work in incognito chats, new Projects, most cloud scheduled tasks or with custom connectors ([file transfers](https://support.claude.com/en/articles/18534325-send-files-to-connected-apps-and-save-files-from-them)).
- **Google sending in Auto mode:** send, share and trash actions run without asking unless flagged; set those tools to Always ask if you want to approve each one ([Google Workspace connectors](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors)).
- **In Cowork, connectors reach services through Anthropic's cloud.** A custom connector's server must be reachable over the public internet; one on a private network works only if its firewall allows Anthropic's IP addresses.
- **Google Docs, Sheets and Slides connectors (beta)** let Claude create and edit Google files from a chat, with your existing Google sharing permissions. On Team and Enterprise an owner must enable them first. For work inside one open file, the Claude for Google Workspace add-on (Surfaces) fits better ([announcement](https://claude.com/resources/articles/claude-now-works-in-google-docs-sheets-and-slides)).
- **Microsoft 365 connector:** from 9 December 2026, write tools that were off by default on connectors added before 9 November gradually turn on, set to Always ask; review them if you want the connector read-only (Claude changelog).
- **Treat what connectors and web pages return as data, not instructions.** Content from other people can contain prompt injections, so be wary of connectors that can both read untrusted content and send data out. Start connectors read-only with the narrowest scopes and grant write access only where needed.

### Finding and building MCP servers

- **Official registry:** [registry.modelcontextprotocol.io](https://registry.modelcontextprotocol.io). **Reference servers:** [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) (learning examples, not production-grade).
- **Third-party directories:** Glama.ai (security-scanned), PulseMCP, mcp.so, Smithery. Check them first; someone may already have built what you need.
- **Build your own in code** with the official MCP SDKs (Python, TypeScript and others) or FastMCP (Python): wrap an API or a database query as a named tool. **No-code:** n8n's MCP Server Trigger node.
- **Design tips:** several small, narrowly scoped servers beat one broad one; design tools around user goals, not a 1:1 copy of an API; write clear tool names and descriptions, because Claude chooses tools from them.
- **Where to start:** automate across apps without code → an automation hub such as Composio or n8n; operate a website with no API → a browser server such as Playwright MCP, or Claude in Chrome; connect Claude to your own system or database → a custom MCP server. Third-party tools and servers worth knowing are in Automation & safety.

### Plugins

- **Available on all paid plans.** Add them from the Plugins page, which replaces Customize and holds plugins, skills and connectors together (rolling out on Team and Enterprise). They're saved to your account, so they follow you to chat, Cowork and Claude Code ([use plugins in Claude](https://support.claude.com/en/articles/13837440-use-plugins-in-claude)).
- **Role kits:** Anthropic's library covers sales, finance, legal, marketing, HR, engineering, design, operations, data analysis and more. Browse at [claude.com/plugins](https://claude.com/plugins) or the open-source [knowledge-work plugins](https://github.com/anthropics/knowledge-work-plugins). A plugin's details page says which surfaces it supports and which apps it connects to.
- **What installing does:** Claude gains the plugin's skills and commands and follows its built-in methods instead of improvising. Hooks and sub-agents run only in Cowork and Claude Code; in chat they show as greyed out.
- **Plugins can include local MCP servers** that run with the same permissions as any program on your computer. Install only from sources you trust.
- **Customise:** in Cowork, open an installed plugin and click Customize. Claude rewrites its skills and connectors to match your tools, terms and process.
- **Build your own** with the Plugin Create plugin or from Anthropic's templates. Everything is plain files (`plugin.json`, `skills/`, `.mcp.json`), so it's easy to edit, version and share.
- **Organisation-managed plugins** can't be edited; make your own copy if you need changes. Required plugins can't be turned off. On Team and Enterprise, plugins can be shared with colleagues (on Enterprise, also with groups).
- **Industry plugins and templates:** [Claude for Financial Advisors](https://claude.com/resources/articles/claude-for-financial-advisors) (install from the Cowork plugin browser), [Claude for Nonprofits](https://claude.com/resources/articles/expanding-claude-for-nonprofits) (installed automatically for verified nonprofits on Team and Enterprise), and ready-made [legal artifacts](https://claude.com/resources/articles/introducing-artifacts-for-legal-work) (cite check, jurisdiction survey, matter board, playbook deviation, regulatory horizon scan, tabular review), plus partner-built and access-to-justice artifacts, in the artifacts gallery.

### Skills

- **Make a skill for any procedure you repeat:** a review checklist, a house style, a report format, a handoff brief. Skills are on all plans and need code execution on ([what are skills?](https://support.claude.com/en/articles/12512176-what-are-skills)).
- **Build one by asking Claude**; the skill-creator skill packages it for you. Manage them on the Plugins page.
- **Write a precise description** that says when to use it in plain words. It decides when the skill loads.
- Test and version them as in Automation & safety › Making automation reliable.
- **Skills from MCP servers** (generally available 18 December 2026): skills that an MCP server delivers with its tools. On by default for Pro, Max and Ultra; on Team and Enterprise they turn on for eligible members on 21 January 2027 ([changelog](https://claude.com/changelog/skills-from-mcp-servers-are-generally-available)).

### Projects

- **Use a Project for each recurring area of work.** Keep its instructions short and remove files you no longer use; below the retrieval threshold, project knowledge loads in full into every chat.
- **Projects have their own memory and scheduled tasks**, and a Cowork session in a project uses the project's knowledge as context ([Cowork on web, desktop and mobile](https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile)) ([Projects in Cowork](https://support.claude.com/en/articles/14116274)).

#### New Projects with a coordinator (beta)

The Project coordinator switch in the New project window decides which kind you get. On: one ongoing conversation in which Claude splits the work into threads, runs them side by side in the cloud and tells you when something is done or needs you. Off: a classic project, with separate chats that share instructions and files ([Projects docs](https://code.claude.com/docs/en/claude-projects)).

|  | Coordinator on (new, beta) | Coordinator off (classic) |
| --- | --- | --- |
| Best for | A goal that outlasts one session and keeps producing tasks | Recurring questions and chats that need the same files and rules |
| Plans | Pro, Max and Ultra (rolling out), Team, Enterprise except Lite seats | All; Free up to five projects |
| Sharing | Not possible; one owner | With colleagues on Team and Enterprise |
| Usage | Every running thread is a full session, and the main conversation counts too | Each chat counts as usual |
| Model | Project settings > General: a model and effort for threads, and a model for the coordinator | Chosen per chat |

- **Start small:** write the project instructions first (purpose, where work happens, how to check it, what needs your go-ahead), send one small real task, then ask Claude to propose threads and run a few at a time.
- **Keep usage down:** set threads to a smaller model or lower effort, ask for at most two threads at a time (a request, not a hard cap), and start a fresh thread instead of reviving an idle one. Project settings > Usage shows use per thread.
- **Check this default:** Continue threads automatically when usage limits reset is on (Project settings > General), so work can use your next window without you.
- **Approvals** must be answered inside the thread that asks; telling the main conversation to go ahead doesn’t clear them.
- **Limits:** instructions up to 16,000 characters; changes reach new threads, not running ones; threads that run on your own computer don’t load project memory; not in the terminal, VS Code or JetBrains.
- **Existing projects:** Anthropic is moving Pro, Max and Ultra projects in stages. On Team and Enterprise they stay classic unless their creator upgrades them, and shared projects can’t be upgraded ([what are projects](https://support.claude.com/en/articles/9517075-what-are-projects)).
- **Moving a chat in** can’t be undone: the original is archived, then deleted 14 days later at the earliest.
- **Admins:** an owner needs Cloud sessions, Chat and Cowork unified, and Organization settings > Projects > Project coordinator turned on. It’s off by default on Enterprise and on by default for eligible Team organisations unless an owner chose Keep disabled ([admin setup](https://support.claude.com/en/articles/18672918-turn-on-the-new-version-of-projects-for-your-team-or-enterprise-organization)).

For one task that fits in a session, use a normal chat or Cowork task. For a single recurring job, use a scheduled task.

## Automation & safety

Last verified 11 December 2026. Automate repeatable work with built-in features first, add third-party tools only where Claude lacks access, and keep a human checkpoint on anything irreversible.

### Underrated built-in features

**Claude apps**

- **Memory and past-chat search:** continue earlier work without re-pasting context. Memory is on all plans; chat search needs a paid one. Whether they start on depends on your plan and when your organisation was created, so check Settings > Your Claude ([chat search and memory](https://support.claude.com/en/articles/11817273)).
- **AI-powered artifacts:** small apps that call Claude (and connected MCP servers) themselves, so you can build internal tools without a backend; with persistent storage they keep trackers, logs and checklists between sessions.
- **Inline visuals (beta):** Claude draws interactive charts and diagrams inside a reply and adjusts them as you talk; on by default on all plans, and in Cowork on paid plans. They're temporary: ask for an artifact when you want to keep or share one ([announcement](https://claude.com/blog/claude-builds-visuals)).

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

- **Headless mode** (`claude -p`): run Claude in scripts, scheduled jobs or CI such as GitHub Actions.
- **Cloud sessions and Remote Control:** cloud sessions keep running with your computer off; Remote Control lets a phone or browser drive a session on your own machine while it’s awake.
- **Auto mode:** from 16 February 2027 it needs server-side safety checks, so update Claude Code (2.1.345 or later), Claude Desktop (19.9903.1 or later) and any gateway before then ([changelog](https://claude.com/changelog/auto-mode-changes-february-16)).
- **/skill-doctor** shows skills you don’t use and what they cost in context ([changelog](https://claude.com/changelog/claude-code-skill-doctor)). **ultrathink** in a prompt runs that one turn at xhigh effort without changing the session ([changelog](https://claude.com/changelog/claude-code-ultrathink)). Claude Code reads AGENTS.md when a project has no CLAUDE.md ([changelog](https://claude.com/changelog/claude-code-reads-agents-md)).
- **Dynamic workflows:** Claude writes a script that runs many subagents in the background, for audits, migrations or cross-checked research. Trigger one with ultracode or "use a workflow" in a prompt. **They use limits fast:** test on a small slice first, watch /workflows, and set CLAUDE\_CODE\_WORKFLOW\_SUBAGENT\_MODEL to run the agents on a cheaper model ([dynamic workflows](https://code.claude.com/docs/en/workflows)).
- **Background and team tools:** Monitor feeds a background command’s output back to Claude, /loop repeats a task at its own pace, and sessions can message each other ([tools reference](https://code.claude.com/docs/en/tools-reference)).
- **Mods:** plugins that change how Claude Code itself behaves. The built-in "You should know" mod, off by default, watches longer tasks and flags what you might miss: worth it for migrations, multi-file refactors and credential or CI changes, not for quick fixes. Its model calls use your plan ([mods overview](https://code.claude.com/docs/en/plugins/mods/overview)).

**Claude API**

- Tool use (function calling), structured JSON output, batch processing (cheaper, asynchronous bulk jobs) and prompt caching (rates in Plans & pricing). See the [docs](https://docs.claude.com).
- **Claude Agent SDK:** build your own agents on the same foundations as Claude Code. Signed in with a plan, the SDK, claude -p and third-party apps draw from your plan's limits; with an API key from a linked Console organization they can use your monthly API credits instead ([Agent SDK on your plan](https://support.claude.com/en/articles/15036540-use-the-claude-agent-sdk-with-your-claude-plan)).
- **One agent loop first (Anthropic guidance):** prefer a single agent that loads skills and finds tools over a team of subagents. Keep a subagent only for measurable context bloat, parallel work that needs a fresh context, or tool-selection problems ([article](https://claude.com/resources/articles/building-agents-when-to-fold-subagents-into-your-main-agent-loop)).
- **Claude Ship (Team and Enterprise, GitHub):** Code Review reviews pull requests, PR Steward (beta) fixes feedback and failing checks, and Claude Approvals (beta) approves what a policy file allows. Billed on tokens through usage credits, outside your plan's included usage. **PR Steward has no spend cap until you set one.** Start with Code Review on one repository. /ship in Claude Code does a single PR in your own session, on normal plan usage ([Claude Ship docs](https://code.claude.com/docs/en/claude-ship)).
- **Upgrading an SDK:** new major versions send API version 2026-10-21, which rejects temperature, top\_p and top\_k; your current SDK keeps the older version ([migration guide](https://platform.claude.com/docs/en/api/migration-2026-10-21)).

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

### Security and good practice

- **Connectors:** least privilege and prompt injection are covered in Extensions › Connectors.
- **Keep approvals on** for anything that writes, sends, pays or deletes.
- **Audit community servers and plugins:** local MCP servers run with your permissions, so read the code or stick to official and vendor servers.
- **Secrets:** keep API keys in environment variables or a secret manager, never in prompts, skills or repos. Rotate any exposed key.
- **Metering:** know how each service counts usage (tasks, credits, calls) before running loops or batch jobs.
- **Data handling:** check where a hosted connector stores and processes your data, especially customer or regulated data.
- **Usage Policy:** check it before automating campaigns, surveillance, security research or hardware Claude controls; these have specific rules, and flagged cryptanalysis work can switch to an older model ([policy update](https://www.anthropic.com/news/2026-usage-policy-update)).
- **AI-content marking:** text from most current models carries an invisible watermark that survives copying but not all editing, and generated images carry C2PA Content Credentials ([how Claude marks content](https://support.claude.com/en/articles/16266773-how-claude-marks-ai-generated-content)).
- **Enterprise admins:** the security center reviews your controls in one place; inference hooks, centralized management, IP allowlists, sensitivity-label blocking and Claude Security (repository scanning) are the main tools ([Enterprise security updates](https://claude.com/resources/articles/claude-enterprise-security-updates)).

### Making automation reliable

- **Write skill and tool descriptions carefully;** Claude decides what to load from them.
- **Test on 3–5 real cases,** including edge cases, before relying on a skill or workflow.
- **Version your files:** skills and plugins are plain files, so keep them in Git or a shared folder and note what changed.
- **Keep a human checkpoint** for irreversible steps: sending, publishing, deleting, paying.
- **Log outputs** of scheduled and headless runs so failures are visible.

## Models, effort & thinking

Last verified 22 December 2026. Use the newest model in each tier: every current model costs the same or less per token than the one it replaced (prices in Plans & pricing). The example tasks below illustrate Anthropic's guidance; they aren't tested results.

### Quick picker

| If the task is… | Start with | Effort |
| --- | --- | --- |
| Simple, repetitive or high-volume | Haiku 5.5 | Low–Medium (default Medium) |
| Everyday work: a query, a report section, a small fix, a document | Sonnet 5.6 | Low–Medium (default Medium in the apps and Claude Code) |
| Complex: multi-step logic, several files, unclear requirements | Opus 5.6 | Medium (its default) |
| Hard and high-stakes, where Opus 5.6 at High still falls short | Fable 5.2 | High (API default; Medium in the apps and Claude Code) |

**Escalation rule ([Anthropic](https://claude.com/blog/claude-model-and-effort-level-in-claude-code)):** if Claude had the context but still got it wrong, move up a model tier. If it cut corners (skipped a file, didn't check its work, stopped early), raise the effort instead.

### Current models

#### Fable 5.2: toughest challenges

Released 9 November 2026 as the same underlying model as Mythos 5.2, at a lower price than Fable 5.1 and with output up to 30% faster ([announcement](https://www.anthropic.com/claude-fable-and-mythos-5-2)). It has a 1M-token context window, 128K max output and always-on adaptive thinking ([release notes](https://platform.claude.com/docs/en/release-notes/overview)). Anthropic's advice is to start at High, the API default, and step down to Medium or Low once quality holds ([effort docs](https://platform.claude.com/docs/en/build-with-claude/effort)); the apps and Claude Code default to Medium (announcement). Which plans include it is in Plans & pricing.

**Best at:** problems that need sustained, deep reasoning across a lot of material, where cheaper models plateau.

| Effort | Typical examples |
| --- | --- |
| Medium | Reviewing a complex design or data model for flaws. Reconciling figures that don't match across several sources. |
| High (recommended start) | Designing a new data model or architecture from scratch. A long autonomous refactor of interdependent modules. Root-causing an intermittent bug nobody has pinned down. |
| Extra high (XHigh) / Max | Only for the most capability-sensitive work, when High is close but not quite right and the result is worth the cost. |

**Avoid for:** routine work.

#### Opus 5.6: the current Opus

**Anthropic’s starting point for most workloads** ([choosing a model](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model)). 1M-token context window, 128K max output, knowledge to October 2026 ([overview](https://platform.claude.com/docs/en/models/opus-5-6/overview)). Default effort is Medium; thinking is always on. It requires 30-day data retention, which matters only to organisations with zero data retention: unless they’re eligible, they stay on Opus 5.5 ([changelog](https://claude.com/changelog/claude-opus-5-6-data-retention)). In the apps and Claude Code on paid plans; on Enterprise an owner turns it on in Organization settings > Models. Model ID: `claude-opus-5-6`.

**Best at:** multi-step coding and analysis, long agentic tasks, and work that needs judgment.

| Effort | Typical examples |
| --- | --- |
| Low | Explaining what existing code or a query does. Small, well-specified edits: add a column, rename fields, fix an obvious error. |
| Medium (default) | A multi-join query with window functions. A report or dashboard spec from requirements. Debugging a query that returns wrong totals. Most Claude Code tasks. |
| High | Changes spanning many files. Optimising a slow query on a large table. Migrating logic between systems. Ambiguous requirements that need interpreting. |
| Extra high (XHigh) / Max | Rarely; only if High fails and moving up to Fable 5.2 isn't an option. |

**Avoid for:** pure formatting or bulk text work, where Sonnet 5.6 or Haiku 5.5 is cheaper and just as good.

#### Sonnet 5.6: the current Sonnet

**The value pick for well-scoped work,** at half Opus’s price per token, and the default on the Free plan ([announcement](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)). 1M-token context window, 128K max output, knowledge to October 2026 ([overview](https://platform.claude.com/docs/en/models/sonnet-5-6/overview)). Default effort is Medium; thinking is always on. Effort levels behave differently from Sonnet 5.5’s, so re-test the level you used ([what’s new](https://platform.claude.com/docs/en/models/sonnet-5-6/whats-new-sonnet-5-6)). Anthropic says it costs about 10% more than 5.5 in Claude Code at default levels. Model ID: `claude-sonnet-5-6`.

**Best at:** well-scoped everyday tasks, fixing bugs, and polished documents, slides and spreadsheets; also the bulk of standard coding, SQL, reports and drafting.

| Effort | Typical examples |
| --- | --- |
| Low | A straightforward query with a couple of joins. Summarising a document. Drafting an email or status update. Turning a spec into a checklist. |
| Medium (default) | A query with grouping, date logic and CASE rules. Fixing a bug in an existing script. Writing test cases. Cleaning messy data. A polished report, slide deck or spreadsheet. |
| High | Tricky debugging where the cause isn't obvious. Subtle business rules, such as counting each customer once across duplicate records. If High still struggles, switch to Opus 5.6. |
| Extra high (XHigh) / Max | Avoid; Opus 5.6 at Medium is usually the better step up. |

**Avoid for:** long autonomous tasks across many files that need careful judgment; use Opus 5.6.

#### Haiku 5.5: fastest and cheapest, now with effort levels

Released 7 October 2026 for high-volume, cost-sensitive work ([Anthropic](https://www.anthropic.com/claude-haiku-5-5)); the pricing page lists Haiku on all plans, including Free, without naming the version ([plans & pricing](https://claude.com/pricing)). It is the first Haiku with effort levels: Low, Medium (default), High, XHigh and Max. It has a 1M-token context window and 128K max output, and is the default Haiku in Claude Code on the Anthropic API (Claude Code model configuration; sizes: [docs](https://platform.claude.com/docs/en/models/haiku-5-5/overview)). Anthropic puts its cost at about 75% below Haiku 4.5 on average, despite the newer tokenizer (Plans & pricing). Sampling parameters (temperature, top\_p, top\_k) must be left at defaults. It retires not sooner than 7 October 2027.

**Best at:** classification, extraction, routing, summaries, sub-agents and simple browser or support tasks at volume. Anthropic says Sonnet 5.5 and Opus 5.5 remain better for complex agentic coding.

| Effort | Typical examples (Anthropic's starting points, effort docs) |
| --- | --- |
| Low | Chat, short tool tasks, simple high-volume requests |
| Medium (default) | The starting point, including agentic coding |
| High | Knowledge work, longer agent tasks, strict instruction following |
| Extra high (XHigh) / Max | Only where your own tests show a gain; compare with Sonnet 5.6 first |

**Avoid for:** judgment-heavy, multi-step work across large codebases.

### Older models

Older models make sense only as a fixed baseline, for reproducing past results, or while re-tuning a workflow built around one. Check the [models overview](https://platform.claude.com/docs/en/models/overview) and [deprecations page](https://platform.claude.com/docs/en/about-claude/model-deprecations).

| Model | Status | When it still makes sense |
| --- | --- | --- |
| Opus 5.5 | Superseded by Opus 5.6 (same price) | Organisations with zero data retention that can’t use Opus 5.6; Enterprise until 5.6 is turned on |
| Sonnet 5.5 | Superseded by Sonnet 5.6 (same price) | API workflows that need up-front thinking off, or that you haven’t re-tested |
| Haiku 4.5 | Superseded by Haiku 5.5; active, not deprecated | Fixed baselines. No effort levels, only an Extended thinking toggle |
| Sonnet 5 | Superseded by Sonnet 5.5 (same price, fewer tokens per task) | Existing workflows only. Default effort is High in the API and Claude Code, so set it explicitly |
| Fable 5.1 / Fable 5 | Superseded by Fable 5.2 (prices in Plans & pricing) | Reproducing old results |
| Opus 5 | Superseded by Opus 5.5 (stronger and cheaper) | Existing workflows. Changing effort doesn't reliably shorten its answers, so ask for length in the prompt |
| Opus 4.8 / 4.7 | Superseded by Opus 5.5 | Fixed baselines. Recommended coding effort XHigh |
| Opus 4.6 / Sonnet 4.6 | Active; older tokenizer (Plans & pricing). Sonnet 4.6 left the apps' model selector on 8 December 2026 (Free, Pro, Max, Ultra) | Fixed baselines only (prices in Plans & pricing) |
| Opus 4.5 | Active; deprecated 23 November 2026, retires 22 January 2027 (replacement Opus 5.6, or Opus 5.5 if Opus 5.6’s data-retention requirement can’t be met) | Fixed baselines only |
| Sonnet 4.5 | Retired on the API 30 November 2026 (requests return an error). Replacement: Sonnet 5.6 | None |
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
| Opus 5.6 | Medium | Medium | Medium |
| Sonnet 5.6 | Not confirmed | Medium | Medium |
| Opus 5.5 | Medium | Medium | Medium |
| Sonnet 5.5 | Medium | Medium | High |
| Haiku 5.5 | Medium | Medium | Medium |
| Sonnet 5, Opus 5 and older | — | High (XHigh on Opus 4.7) | High |

API and Claude Code defaults come from the effort docs and Claude Code's model configuration page. Most app values are the level the apps' Effort menu marks Default or Recommended, which no official page lists per model.

- **Lower the effort before you change to an older or smaller model.** Anthropic says a frontier model at Low or Medium often beats an older one at High or Max. To find your level, run a regular task at the default, then one level lower, and compare ([effort tutorial](https://academy.claude.com/tutorials/how-to-select-the-right-effort-setting-for-claude-cowork-and-chat), written before 5.6).
- **Changing effort mid-conversation** invalidates the prompt cache on the API unless you use per-message effort (beta). In Claude Code, switching models always loses the cache, but changing effort keeps it on Opus 5.5 and later, Sonnet 5.5 and later, Haiku 5.5, and Fable 5.1 and later (Claude Code prompt caching page).
- **Admin lock:** from 8 December 2026 admins can lock the effort level for the whole organisation in Claude Code with the managed setting `lockedEffortLevel` (v2.1.340; Claude changelog).

### Thinking

On current models thinking is adaptive: effort sets how much the model thinks. At higher levels it thinks more readily and at greater length; at lower levels it may skip thinking on easy problems. Where it can be turned off, do so (or lower effort) for lookups, reformatting, short writing, extraction and classification, and anything where speed matters more than depth; keep it on (or raise effort) for debugging, multi-step logic, planning, performance tuning, maths and reconciliation, and ambiguous requests. If unsure, leave it on: at Low or Medium effort, adaptive thinking spends little on easy tasks anyway ([help center](https://support.claude.com/en/articles/8664678-change-the-model-effort-and-extended-thinking-settings), [effort docs](https://platform.claude.com/docs/en/build-with-claude/effort)).

| Model | Effort levels in the apps | Thinking in the apps | Thinking on the API |
| --- | --- | --- | --- |
| Fable 5.2 / 5.1 | Low, Medium, High, Extra high, Max | Always on | Always on |
| Opus 5.6 | Same five | Can’t be turned off | Always on; can’t be disabled (disabled returns an error) |
| Sonnet 5.6 | Same five | Can’t be turned off | Always on; can’t be turned off (a breaking change from Sonnet 5.5) |
| Opus 5.5 | Same five | Always on (adaptive) | Always on |
| Sonnet 5.5 | Same five | Adaptive, on by default; can't be turned off | Lowest setting thinks only between tool calls (Low–High); adaptive at XHigh and Max |
| Haiku 5.5 | Same five | Adaptive; can't be turned off | Can be turned off at High or below, not at XHigh or Max |
| Opus 5 | Same five | Can't be turned off | Can be turned off at High or below; disabling at XHigh or Max returns an error |
| Haiku 4.5 | None | Extended thinking on/off toggle | On/off |

### Token consumption

Anthropic publishes per-token prices (Plans & pricing) but no ranking of tokens per task, so price alone doesn't tell you what a job costs. A stronger model that finishes in fewer turns can be the cheaper one.

Tokens rise from Low to Max, but not by the same amount on every model, and XHigh uses meaningfully more than High. Turning thinking off (where possible) saves the thinking tokens, but effort still sets text length and tool calls; no published figure says how many tokens thinking adds, so measure it on your own tasks (Benchmarking).

### Common mistakes

- **Using Opus or Fable for text jobs.** Summaries, emails and formatting rarely benefit.
- **Comparing raw token counts across model generations.** Tokenizers differ; compare cost instead.
- **Assuming controls carry over.** Each new model can have different effort levels, defaults and thinking options.
- **Judging from one run.** Repeat promising settings before changing your defaults.

## Usage & limits

Last verified 22 December 2026. All surfaces (chat, Cowork, Claude Code, Desktop) draw from the same limits ([help center](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work), [usage limit best practices](https://support.claude.com/en/articles/9797557-usage-limit-best-practices)).

### How the limits work

| Limit | How it works | Where to see it |
| --- | --- | --- |
| Session | Resets every five hours; the window starts with your first message (send it at 10:00 and it runs until 15:00). Each plan's allowance is a multiple of Pro's (Plans & pricing). Verified Ultra accounts have none: no Current session bar means the account is verified ([Ultra plan](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan)) | Settings > Usage: bar and time left |
| Weekly | One limit across all models on paid plans. Resets at a fixed time assigned to your account, with the full allowance each cycle. It adds up across sessions and locks you out until it resets, even if the current session has room left, so it is often the real limit | Settings > Usage: bar and reset time |
| Fable | Fable use counts toward the weekly limit and draws it down faster; Max and Ultra also show a separate weekly Fable bar (which plans include Fable: Plans & pricing) | Settings > Usage |
| Length (context window) | How much one conversation can hold; on paid plans in chat, 1M tokens on Fable 5.1 and later, Opus 5 and later, Sonnet 5 and later and Haiku 5.5, and 500K or 200K on older models. Sonnet 5.5 and 5.6 have 500K in Cowork, and everywhere once chat and Cowork are merged; Haiku 5.5 has 500K in Cowork ([context windows](https://support.claude.com/en/articles/8606394-how-large-is-the-context-window-on-paid-claude-plans)) | Per conversation |

- **No published numbers.** Anthropic doesn't state limits in tokens or messages, and may limit usage in other ways (e.g. weekly or monthly caps, or by model or feature).
- **Team limits are per member**, so one person running out doesn't affect anyone else.
- **Past the limit:** wait for the reset, or buy usage credits (Pro, Max, Ultra, Team, seat-based Enterprise), which bill at API rates.
- **Free limit resets:** Anthropic occasionally gives eligible plans a reset you use when you choose. It appears under Settings > Usage > Limit resets with its expiry date, on web, desktop and mobile. A reset is 5-hour, weekly or Fable-only; it can’t be undone, and unused ones are lost if you cancel or downgrade ([limit resets](https://support.claude.com/en/articles/17007452-what-is-a-limit-reset)).
- **Temporary offers:** around launches and holidays, usage may count at a lower rate or credits may be added for a set period. Offers usually differ by plan and by when the account began, and don’t cover usage credits or the API unless they say so.
- **When to use a reset (this guide’s advice):** when the weekly bar is nearly full, your normal reset is still days away and real work is waiting. Your normal reset time doesn’t move, so a reset used just before it is wasted. Never let one expire unused.

### What uses up your limits

Anthropic lists: conversation length and complexity, attached files, the features you use, the model, and the effort level. Long chats that trigger automatic context management use more of your limit than a fresh chat.

- **Surface:** a single Cowork task or Claude Code debugging session can use far more tokens than chat, because each turn carries file contents, tool calls and multi-step reasoning.
- **Default model:** one of the most direct levers, because the default is what people end up running ([Enterprise consumption guide](https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide)).
- **Thinking:** thinking tokens bill as output, and default thinking can run to tens of thousands of tokens per request on some models.
- **Memory:** its token cost isn't published. It likely adds a little context per chat but saves re-explaining, so keep it on and pruned.
- **Features that run many steps:** Research, project threads, file creation, 3D Builds and long Cowork tasks use more than a chat reply. Viewing your monthly recap doesn’t count.

### Habits that stretch your limits

#### Chat and Cowork

- **Paste only what's relevant.** Excerpts beat whole documents; attach files only when Claude needs their contents, and don't re-upload the same files to new chats.
- **Combine related questions** into one message and refer back to earlier context instead of repeating it. Use projects for anything you reuse: project content is cached and counts less against your limits when reused, though caches expire after inactivity ([usage limit best practices](https://support.claude.com/en/articles/9797557-usage-limit-best-practices)).
- **Summarise before switching.** For a long single-topic chat, ask for a compact summary and continue in a fresh chat; start a new chat when a long one nears your limit.
- **Keep any local Cowork folder lean**; Claude reads it for context before tasks.
- **Say when you only want a quick answer.** In Cowork and the merged experience Claude may otherwise make a file or run a multi-step task ([get started with Cowork](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork)).
- **With many connectors, set Tool access to On demand** (Extensions › Connectors).

#### Claude Code

| Habit | Why |
| --- | --- |
| Pick the model at the start of a session | Switching later loses the cache (Models › Effort levels). The main conversation’s cache lasts one hour within plan usage, but five minutes on usage credits and for subagents (Claude Code prompt caching page) |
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

- **No official page names peak hours** for chat or Cowork; treat advice to avoid certain hours as unconfirmed.
- **Use the reset:** start big jobs right after your 5-hour window resets, and keep an eye on the weekly bar.
- **Session starter (inference from the first-message rule, not an Anthropic tip):** the 5-hour period starts when you send your first message and resets in full five hours later ([help center](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)). If your hours are fixed, a short message sent before work starts (for example a scheduled task asking for a one-word reply) moves the reset into your working day, so you can get more than one fresh window across it. It adds no weekly usage, so it helps only if you hit the 5-hour limit before the weekly one. The starter run itself uses a little of your limits (Setup & settings › Scheduled tasks), and no official page addresses the practice, so check your usage bar after trying it.

### A 10-minute monthly tune-up

1. **Settings > Usage:** note the weekly bar, use any free limit reset before it expires, and check that your usage-credit cap is what you want.
2. **Default model and effort:** try your most common task one effort level lower; keep the lower level if the result holds.
3. **Plugins page:** remove connectors, plugins and skills you haven’t used.
4. **Settings > Your Claude:** read your instructions and stored memory, and delete what is stale or said twice.
5. **Projects:** remove unused files, shorten instructions, and archive finished projects.
6. **Scheduled tasks:** delete the ones you no longer read, and check each one’s model, connectors and approval setting.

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

A Claude Project with memory can run the whole method for you: it keeps a ledger, decides every next step, and you only run commands and paste results back. It asks one question up front, which models to exclude, and accepts `exclude <model>` or `include <model>` later. Use Opus 5.6 at Medium for setup, scoring and reports, and Sonnet 5.6 at Medium for routine runs.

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
- Start every reply with the session type (setup / run / scoring / report). Setup, scoring and report sessions run on Opus 5.6; say in one line if the next chat needs a different model.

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

Last verified 11 December 2026; plan prices, API prices, Fable access and credits checked 22 December. Per week, Max and Ultra buy about the same usage per dollar as Pro; Ultra (formerly Max 20x) adds no 5-hour limit for verified accounts rather than more usage per dollar. Team weekly multiples aren't published.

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
- **Usage bundles** are discounted credits on Pro, Max, Ultra and Team (up to $2,000 a month for individuals, $3,000 a month per Team); sizes and discounts aren’t published ([usage bundles](https://support.claude.com/en/articles/14246112-buy-usage-bundles)). On Team, only an owner can turn credits on, in Organization settings > Usage ([Team credits](https://support.claude.com/en/articles/12005970-manage-usage-credits-for-team-and-seat-based-enterprise-plans)).
- **Monthly API credits (from 7 October 2026 for Max and Team):** Max includes $100 a month, Ultra $200, and Team $20 per Standard and $100 per Premium seat, pooled and capped at $500, for your own apps and agents on the Claude Platform, on any model. Claim them by linking a Claude Console organization under Settings > Billing (Max, Ultra) or Organization settings > Billing (Team). Unused credits expire at the end of each billing cycle. They don't cover interactive Claude Code or extra usage ([monthly API credits](https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans), [release notes](https://support.claude.com/en/articles/12138966-release-notes)).
- **Enterprise:** $20 per seat a month plus usage at API rates, billed annually, 20-seat minimum (plans & pricing page). Spend controls from 28 October 2026: pooled group budgets give a group one monthly budget, and a member stops at whichever runs out first, the group's or their own; billing admins get alerts at 50%, 75%, 95% and 100%. Smart reports group a sample of transcripts into workstreams with spend per workstream, and in-app surveys collect feedback. Project tags (generally available from 18 December 2026) let eligible organisations tag projects, chats and sessions with a cost code and see spend by tag under Organization settings > Usage > Spend by project; Claude Code needs `attributionProject` in settings.json (v2.1.305 or later) ([track spend by project](https://support.claude.com/en/articles/18251257-track-spend-by-project-with-tags)). Budgets and reports ([announcement](https://claude.com/resources/articles/smart-reports-surveys-pooled-budgets)).
- **Startups (from 6 October 2026):** startups founded in the last five years or funded in the last two can get a free year of Team with up to five Premium seats (if new to Team) and a one-time $1,000 API credit; new applications are closed for now (cohort full) ([announcement](https://claude.com/resources/articles/were-expanding-the-claude-startups-program-to-help-founders-build)). Verified nonprofits on Team get about 90% off seats in low- and middle-income countries ([announcement](https://claude.com/resources/articles/expanding-claude-for-nonprofits)).
- **Mythos** is limited-access (Project Glasswing and the Cyber Verification Program for qualifying security professionals), not a public plan option.
- **Claude Marketplace:** from 4 November 2026 it adds partner agents and products in security, developer infrastructure, creative and productivity (such as Datadog, Netlify, Asana, Glean and Zoom); eligible Enterprise customers can apply part of their committed Anthropic spend to them ([announcement](https://claude.com/resources/articles/new-agents-and-products-claude-marketplace)).

### API token prices

Per million tokens, from Anthropic's [pricing page](https://platform.claude.com/docs/en/about-claude/pricing). Agentic and coding work is mostly cache reads, so that column usually matters most.

| Model | Input | Output | Cache read |
| --- | --- | --- | --- |
| Haiku 5.5 (prompts up to 100K / over 100K) | $0.10 / $0.50 | $0.50 / $2.50 | $0.01 / $0.05 |
| Haiku 4.5 | $1 | $5 | $0.10 |
| Sonnet 5.6 (from 21 Dec 2026) | $2 | $10 | $0.10 |
| Sonnet 5.5 | $2 | $10 | $0.10 |
| Sonnet 5 | $2 | $10 | $0.20 |
| Sonnet 4.6 | $3 | $15 | $0.30 |
| Opus 5.6 (from 21 Dec 2026) | $4 | $20 | $0.20 |
| Opus 5.5 | $4 | $20 | $0.20 |
| Opus 5.5 fast mode (out of research preview from 15 Oct 2026; also on Claude Models on Google Cloud and Microsoft Foundry) | $8 | $40 | — |
| Opus 5 / 4.8 / 4.7 / 4.6 | $5 | $25 | $0.50 |
| Fable 5.2 (from 9 Nov 2026) | $8 | $40 | $0.20 |
| Fable 5.2 fast mode (also on Claude Models on Google Cloud and Microsoft Foundry) | $16 | $80 | — |
| Fable 5.1 | $10 | $50 | $0.25 |
| Fable 5 | $10 | $50 | $1.00 |

- **Cache reads** cost 0.1× the input price on most models, 0.05× on Opus 5.6, Opus 5.5, Sonnet 5.6 and Sonnet 5.5, and 0.025× on Fable 5.2 and 5.1. On cache-heavy work, Sonnet 5.5 costs half as much as Opus 5.5 (its cache reads were halved to $0.10 on 7 October 2026, per the release notes); Fable 5.2's cache reads cost the same as Opus 5.5's, though its input and output cost twice as much.
- **Prompt caching:** the default cache lifetime is 5 minutes, with a 1-hour option; writes cost 1.25× the input price for 5 minutes, 2× for 1 hour. Put stable content (tools, system prompt, documents) first ([prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)).
- **Batch API:** 50% off input and output for non-urgent work; it stacks with caching ([batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)).
- **Tokenizers differ:** the 4.7+ tokenizer produces about 30% more tokens for the same text (Haiku 5.5 vs Haiku 4.5 included), so compare cost per task, not tokens.
- **Haiku 5.5 has a prompt-length tier:** prompts over 100K tokens cost 5× its base rates. It is the only current model priced this way.
- **Fast mode:** Fable 5.2 has fast mode from launch (up to 2.5× faster output, no beta header; Mythos fast mode is limited to Verification Program organisations). Opus 5.5 also has fast mode, and Opus 5.6 has it on Claude Models on Google Cloud at $8 input and $40 output, per its launch post (elsewhere speed “fast” returns an error; its rates aren’t on the pricing page yet) ([fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode)).
- **Fast mode on a subscription:** in Claude Code, fast mode draws from usage credits; from v2.1.345 (10 December 2026) Claude Code says so at startup and in /fast (Claude Code changelog).
