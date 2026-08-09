# SkillVault

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Skills](https://img.shields.io/badge/skills-14-brightgreen.svg)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-orange.svg)
![Maintained](https://img.shields.io/badge/maintained-yes-success.svg)

A curated, **tested** collection of Claude Skills — vetted, trimmed, and confirmed to work in **claude.ai chat** (not just Claude Code).

See [CONTRIBUTING.md](CONTRIBUTING.md) for the vetting checklist, [SECURITY.md](SECURITY.md) for how we handle unsafe skills, and [CHANGELOG.md](CHANGELOG.md) for version history.

## Why this exists

Most "awesome-claude-skills" lists are raw link dumps. A Snyk security audit of ~4,000 skills found 36% had at least one security flaw and 76 were confirmed malicious. Separately, a lot of skills are written for **Claude Code specifically** — they lean on subagent dispatch, persistent local git state, or CLI tools like `gh` — and silently do nothing in claude.ai's web/mobile chat interface, where the sandbox resets between sessions.

This repo exists to fix both problems:
- Every skill here has been **read in full**, not just linked.
- Every skill has been **trimmed** of Claude-Code-only dependencies and bloat (one skill went from 1.4MB → 95KB by dropping 17 irrelevant language guides).
- Every skill's frontmatter has been **checked against claude.ai's upload requirements** (only `name`, `description`, `license`, `compatibility`, `metadata`, `allowed-tools` are allowed — extra fields like `version`/`author`/`tags` will reject the upload).
- Every skill is labeled by **where it actually works**.

## How to use a skill

**claude.ai (web/mobile):** Settings → Capabilities (or Skills) → Upload skill → pick the `.zip` from `downloads/` → toggle on. Requires a paid plan with Code execution enabled.

**Claude Code:** `cp -r skills/<name> ~/.claude/skills/` or clone this repo and point your skills directory at it.

## Compatibility legend

| Badge | Meaning |
|---|---|
| 🟢 **Chat-ready** | Pure markdown guidance, no CLI/browser/local-git dependency. Works fully in claude.ai chat. |
| 🟡 **Chat-partial** | Core guidance works in chat; some referenced scripts/tools need a local environment to run. |
| 🔵 **Claude Code** | Needs persistent local state, `gh` CLI, or subagent dispatch. Chat-incompatible by design. |

---

## Engineering discipline

| Skill | Compat | What it does | Source | License |
|---|---|---|---|---|
| [`test-driven-development`](skills/test-driven-development) | 🟢 | Red-green-refactor discipline; forces a failing test before implementation code | [obra/superpowers](https://github.com/obra/superpowers) | MIT |
| [`systematic-debugging`](skills/systematic-debugging) | 🟢 | Root-cause tracing over guess-and-check; condition-based waiting instead of sleeps | [obra/superpowers](https://github.com/obra/superpowers) | MIT |
| [`verification-before-completion`](skills/verification-before-completion) | 🟢 | Requires running and confirming output before claiming something is fixed/done | [obra/superpowers](https://github.com/obra/superpowers) | MIT |
| [`code-review-skill`](skills/code-review-skill) | 🟢 | Review guidance for React/TS/Python/FastAPI + architecture, security, performance checklists (trimmed from 21 language guides to 4) | [awesome-skills/code-review-skill](https://github.com/awesome-skills/code-review-skill) | MIT |

## Interview / system design

| Skill | Compat | What it does | Source | License |
|---|---|---|---|---|
| [`system-design`](skills/system-design) | 🟢 | HLD/LLD interview coach — estimation, scaling, caching, CAP/PACELC trade-offs | [git-akki/system-design-skill](https://github.com/git-akki/system-design-skill) | MIT (Akash Yadav) |
| [`tech-resume-optimizer`](skills/tech-resume-optimizer) | 🟢 | Resume optimization specifically for SWE/PM/technical roles | [Paramchoudhary/ResumeSkills](https://github.com/Paramchoudhary/ResumeSkills) | MIT |
| [`resume-bullet-writer`](skills/resume-bullet-writer) | 🟢 | Turns weak bullets into metric-driven, impact-focused statements | [Paramchoudhary/ResumeSkills](https://github.com/Paramchoudhary/ResumeSkills) | MIT |
| [`interview-prep-generator`](skills/interview-prep-generator) | 🟢 | Generates STAR stories and practice questions from a resume | [Paramchoudhary/ResumeSkills](https://github.com/Paramchoudhary/ResumeSkills) | MIT |

## Design / frontend

| Skill | Compat | What it does | Source | License |
|---|---|---|---|---|
| [`design-studio`](skills/design-studio) | 🟢 | Forces real brand/context gathering before designing; pushes against generic "AI slop" UI (gradient blobs, default fonts); ships multiple design variations. *Renamed from `claude-design` — claude.ai blocks skill names containing the reserved word "claude".* | [jiji262/claude-design-skill](https://github.com/jiji262/claude-design-skill) | MIT (jiji262) |
| [`web-design-guidelines`](skills/web-design-guidelines) | 🟢 | Accessibility/UX compliance checklist from Vercel Engineering | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | MIT |
| [`vercel-react-best-practices`](skills/vercel-react-best-practices) | 🟢 | 45 React/Next.js performance rules (data fetching, caching, bundle size), organized by impact. *Trimmed: dropped a 108KB Claude-Code-only `AGENTS.md` bootstrap file.* | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | MIT |

## AI/ML

| Skill | Compat | What it does | Source | License |
|---|---|---|---|---|
| [`pinecone-rag`](skills/pinecone-rag) | 🟢 | Production RAG patterns for Pinecone — hybrid search, metadata filtering, namespaces | [Orchestra-Research/AI-Research-SKILLs](https://github.com/Orchestra-Research/AI-Research-SKILLs) | MIT |
| [`langchain-agents`](skills/langchain-agents) | 🟢 | LangChain patterns — ReAct agents, tool calling, memory management, vector retrieval | [Orchestra-Research/AI-Research-SKILLs](https://github.com/Orchestra-Research/AI-Research-SKILLs) | MIT |

## DevOps / deployment

| Skill | Compat | What it does | Source | License |
|---|---|---|---|---|
| [`ci-cd-pipelines`](skills/ci-cd-pipelines) | 🟡 | GitHub Actions/GitLab CI/Jenkins pipeline design, security, secrets management. *Note: upstream SKILL.md references a `scripts/generate_pipeline.py` helper that doesn't actually exist in the source repo — guidance and templates work, that one script doesn't.* | [compufreq/claude-skills](https://github.com/compufreq/claude-skills) | **CC BY-NC-SA 4.0** (Alaa Alhorani) — ⚠️ non-commercial, share-alike, attribution required |

---

## What we deliberately left out

- **`dispatching-parallel-agents`, `subagent-driven-development`, `using-git-worktrees`** (from `obra/superpowers`) — depend on Claude Code's subagent dispatch and persistent local git worktrees. Dead weight in claude.ai chat.
- **Most GitHub PR-review skills** (`aidankinzett/claude-git-pr-skill`, `SpillwaveSolutions/pr-reviewer-skill`, `maddevsio/ai-review-skill`) — all require an authenticated local `gh` CLI.
- **`career-ops` and its forks** — need Playwright browser automation and persistent local application-tracking state.
- **Most "MERN stack" skill searches** — turned out to be course/roadmap content, not actual Skills.

## Contributing

Found a skill that's genuinely useful and works in claude.ai chat (not just Claude Code)? Open a PR with:
1. The skill folder under `skills/<name>/`
2. A zipped copy under `downloads/<name>.zip`
3. A row in the relevant README table with compat badge + source attribution

Please don't submit skills you haven't personally read in full — see the [Snyk audit](https://github.com/obviousworks/Claude-AI-skills-collection-2026) linked above for why that matters.

## License

This repo's own content (README, categorization, trimming) is MIT. Each skill retains its original upstream license — see the table above and each skill folder for details. This is a redistribution/curation project, not original authorship of the skill content itself.
