# SkillVault

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Skills](https://img.shields.io/badge/skills-100-brightgreen.svg)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-orange.svg)
![Validate Skills](https://github.com/Zephyrex21/claude-skills-vetted/actions/workflows/validate-skills.yml/badge.svg)
![Stars](https://img.shields.io/github/stars/Zephyrex21/claude-skills-vetted?style=flat)
![Last Commit](https://img.shields.io/github/last-commit/Zephyrex21/claude-skills-vetted)

A collection of 100 AI agent skill packages: 43 previously curated skills and 57 source-screened previews. All packages are structurally validated; full manual vetting and runtime testing of new previews are outstanding.

Explore the [catalog](catalog.json), [platform installation guide](PLATFORMS.md), and [contributors](CONTRIBUTORS.md). Browse the [live SkillVault website](https://zephyrex21.github.io/claude-skills-vetted/) for search, filters and downloads.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the vetting checklist, [SECURITY.md](SECURITY.md) for how we handle unsafe skills, [FAQ.md](FAQ.md) for common questions, and [CHANGELOG.md](CHANGELOG.md) for version history.

A machine-readable index of every skill — name, description, category, compatibility, license, source — is available in [`catalog.json`](catalog.json).

**Using a local agent?** Run `python scripts/install_skill.py --list` to see available skills. See [platform installation commands](PLATFORMS.md) for Claude Code, Codex and Antigravity; the installer refuses overwrites and requires explicit preview acknowledgement.

## Contents

- [Why this exists](#why-this-exists) · [How to use a skill](#how-to-use-a-skill) · [Compatibility legend](#compatibility-legend)
- [Engineering discipline](#engineering-discipline) · [Planning & workflow](#planning--workflow-from-obrasuperpowers)
- [Interview / system design](#interview--system-design) · [Career / job search](#career--job-search-additional)
- [Design / frontend](#design--frontend) · [AI/ML](#aiml) · [AI/ML — agent frameworks & tooling](#aiml--agent-frameworks--tooling)
- [Testing](#testing) · [Database / backend](#database--backend) · [Security](#security) · [DevOps / deployment](#devops--deployment)
- [What we left out](#what-we-deliberately-left-out) · [Contributing](#contributing) · [License](#license)

## Why this exists

Most "awesome-claude-skills" lists are raw link dumps. A [Snyk security audit of ~4,000 skills](https://github.com/obviousworks/Claude-AI-skills-collection-2026) found 36% had at least one security flaw and 76 were confirmed malicious. Separately, a lot of skills are written for **Claude Code specifically** — they lean on subagent dispatch, persistent local git state, or CLI tools like `gh` — and silently do nothing in claude.ai's web/mobile chat interface, where the sandbox resets between sessions.

This repo exists to fix both problems:
- Original curated entries were reviewed under the original vetting workflow. New previews are source-pinned, license-checked and statically screened, not promoted to fully vetted until the review and runtime checklist is complete.
- New previews retain upstream resources, including optional scripts; their provenance notes describe modifications and known limitations.
- Every skill's frontmatter has been **checked against claude.ai's upload requirements** (only `name`, `description`, `license`, `compatibility`, `metadata`, `allowed-tools` are allowed — extra fields like `version`/`author`/`tags` will reject the upload).
- Every skill is labeled with its curated Claude compatibility classification. All 100 packages have a recorded Codex CLI metadata discovery check; Antigravity and Claude are not newly runtime-tested. See [platform evidence](PLATFORMS.md).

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

## Planning & workflow (from obra/superpowers)

| Skill | Compat | What it does | Source | License |
|---|---|---|---|---|
| [`brainstorming`](skills/brainstorming) | 🟢 | Structured idea generation before committing to an approach | [obra/superpowers](https://github.com/obra/superpowers) | MIT |
| [`receiving-code-review`](skills/receiving-code-review) | 🟢 | How to actually process and act on review feedback instead of just reacting to it | [obra/superpowers](https://github.com/obra/superpowers) | MIT |
| [`writing-plans`](skills/writing-plans) | 🟡 | Structured technical planning before implementation. *Some sections reference subagent dispatch/worktrees — core planning guidance still applies solo.* | [obra/superpowers](https://github.com/obra/superpowers) | MIT |
| [`executing-plans`](skills/executing-plans) | 🟡 | Disciplined execution of a written plan, checkpoint by checkpoint. *References subagents/worktrees in places — usable single-threaded.* | [obra/superpowers](https://github.com/obra/superpowers) | MIT |
| [`requesting-code-review`](skills/requesting-code-review) | 🟡 | How to frame a review request so you get useful feedback. *Some subagent-dispatch content doesn't apply in chat.* | [obra/superpowers](https://github.com/obra/superpowers) | MIT |
| [`writing-skills`](skills/writing-skills) | 🟡 | Meta-skill: how to write a good SKILL.md yourself. *Long (679 lines), some subagent-specific sections.* | [obra/superpowers](https://github.com/obra/superpowers) | MIT |

## AI/ML — agent frameworks & tooling

| Skill | Compat | What it does | Source | License |
|---|---|---|---|---|
| [`llamaindex`](skills/llamaindex) | 🟢 | Data framework for RAG — 300+ ingestion connectors, indexing, query engines | [Orchestra-Research/AI-Research-SKILLs](https://github.com/Orchestra-Research/AI-Research-SKILLs) | MIT |
| [`crewai`](skills/crewai) | 🟢 | Multi-agent orchestration — role-based agent teams, sequential/hierarchical workflows | [Orchestra-Research/AI-Research-SKILLs](https://github.com/Orchestra-Research/AI-Research-SKILLs) | MIT |
| [`whisper`](skills/whisper) | 🟢 | OpenAI's speech-to-text model — 99 languages, transcription, translation | [Orchestra-Research/AI-Research-SKILLs](https://github.com/Orchestra-Research/AI-Research-SKILLs) | MIT |
| [`clip`](skills/clip) | 🟢 | Vision-language model — zero-shot image classification, image-text matching | [Orchestra-Research/AI-Research-SKILLs](https://github.com/Orchestra-Research/AI-Research-SKILLs) | MIT |
| [`instructor`](skills/instructor) | 🟢 | Structured, type-safe data extraction from LLM outputs with Pydantic validation | [Orchestra-Research/AI-Research-SKILLs](https://github.com/Orchestra-Research/AI-Research-SKILLs) | MIT |
| [`dspy`](skills/dspy) | 🟢 | Declarative LM programming — automatic prompt optimization, modular RAG/agent pipelines | [Orchestra-Research/AI-Research-SKILLs](https://github.com/Orchestra-Research/AI-Research-SKILLs) | MIT |
| [`langsmith`](skills/langsmith) | 🟢 | LLM observability — tracing, evaluation, production monitoring | [Orchestra-Research/AI-Research-SKILLs](https://github.com/Orchestra-Research/AI-Research-SKILLs) | MIT |

## Career / job search (additional)

| Skill | Compat | What it does | Source | License |
|---|---|---|---|---|
| [`linkedin-profile-optimizer`](skills/linkedin-profile-optimizer) | 🟢 | Optimize LinkedIn for recruiter search visibility and engagement | [Paramchoudhary/ResumeSkills](https://github.com/Paramchoudhary/ResumeSkills) | MIT |
| [`cover-letter-generator`](skills/cover-letter-generator) | 🟢 | Personalized cover letters from resume + job description | [Paramchoudhary/ResumeSkills](https://github.com/Paramchoudhary/ResumeSkills) | MIT |
| [`resume-tailor`](skills/resume-tailor) | 🟢 | Customize resume per job posting while staying truthful | [Paramchoudhary/ResumeSkills](https://github.com/Paramchoudhary/ResumeSkills) | MIT |
| [`resume-ats-optimizer`](skills/resume-ats-optimizer) | 🟢 | ATS compatibility check + keyword match analysis | [Paramchoudhary/ResumeSkills](https://github.com/Paramchoudhary/ResumeSkills) | MIT |
| [`resume-formatter`](skills/resume-formatter) | 🟢 | ATS-friendly formatting, clean scannable layouts | [Paramchoudhary/ResumeSkills](https://github.com/Paramchoudhary/ResumeSkills) | MIT |
| [`salary-research`](skills/salary-research) | 🟡 | Compare advertised pay ranges, separating minimum-only offers and duplicates. Optional local Python helper. | [Jobs API](https://github.com/thejobsapi/skills/tree/main/skills/salary-research) | MIT |

## Testing

| Skill | Compat | What it does | Source | License |
|---|---|---|---|---|
| [`vitest`](skills/vitest) | 🟢 | Vitest framework — fast unit tests, Vite integration, component testing, mocking | [full-stack-skills/testing-skills](https://github.com/full-stack-skills/testing-skills) | Apache-2.0 |
| [`pytest`](skills/pytest) | 🟢 | pytest framework — fixtures, parametrization, mocking, plugins | [full-stack-skills/testing-skills](https://github.com/full-stack-skills/testing-skills) | Apache-2.0 |
| [`playwright`](skills/playwright) | 🟢 | Cross-browser E2E testing — browser automation, page objects | [full-stack-skills/testing-skills](https://github.com/full-stack-skills/testing-skills) | Apache-2.0 |

## Database / backend

| Skill | Compat | What it does | Source | License |
|---|---|---|---|---|
| [`docker`](skills/docker) | 🟢 | Container build/security/deployment best practices | [Mindrally/skills](https://github.com/Mindrally/skills) | Apache-2.0 |
| [`mongodb-development`](skills/mongodb-development) | 🟢 | MongoDB with Mongoose, aggregation pipelines, TypeScript patterns | [Mindrally/skills](https://github.com/Mindrally/skills) | Apache-2.0 |
| [`supabase-development`](skills/supabase-development) | 🟢 | Supabase database, auth, real-time subscriptions, Edge Functions | [Mindrally/skills](https://github.com/Mindrally/skills) | Apache-2.0 |
| [`prisma-client-api`](skills/prisma-client-api) | 🟢 | Prisma Client query API — CRUD, transactions, raw SQL (targets Prisma 7.9.x) | [prisma/skills](https://github.com/prisma/skills) (official) | MIT |
| [`prisma-database-setup`](skills/prisma-database-setup) | 🟢 | Configuring Prisma across PostgreSQL/MySQL/SQLite/MongoDB providers | [prisma/skills](https://github.com/prisma/skills) (official) | MIT |

## Security

| Skill | Compat | What it does | Source | License |
|---|---|---|---|---|
| [`auth-implementation-patterns`](skills/auth-implementation-patterns) | 🟢 | JWT, OAuth2, session management, RBAC — secure auth system design | [wshobson/agents](https://github.com/wshobson/agents) | MIT |
| [`secrets-management`](skills/secrets-management) | 🟢 | Secure secrets handling in CI/CD — Vault, AWS Secrets Manager, platform-native | [wshobson/agents](https://github.com/wshobson/agents) | MIT |

---

## Source-screened expansion (preview)

These additions are **not yet fully vetted**: package structure, source revision, source file hashes, license text, basic static risk screening and Python syntax were checked; full manual and runtime reviews remain outstanding. Inspect `SOURCE.md` before installing. Compatibility labels are conservative estimates.

| Skill | Compat | Category | Upstream | License |
|---|---|---|---|---|
| [`airflow-dag-patterns`](skills/airflow-dag-patterns) | 🟡 | Data engineering | [wshobson/agents](https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/data-engineering/skills/airflow-dag-patterns) | MIT |
| [`api-design-principles`](skills/api-design-principles) | 🟡 | Database / backend | [wshobson/agents](https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/backend-development/skills/api-design-principles) | MIT |
| [`architecture-decision-records`](skills/architecture-decision-records) | 🟡 | Engineering discipline | [wshobson/agents](https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/documentation-generation/skills/architecture-decision-records) | MIT |
| [`chroma`](skills/chroma) | 🟡 | AI/ML | [Orchestra-Research/AI-Research-SKILLs](https://github.com/Orchestra-Research/AI-Research-SKILLs/tree/773a52944ba4747a18bd4ae9ade53fff041adcbc/15-rag/chroma) | MIT |
| [`cli-creator`](skills/cli-creator) | 🔵 | Engineering discipline | [openai/skills](https://github.com/openai/skills/tree/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/cli-creator) | Apache-2.0 |
| [`data-quality-frameworks`](skills/data-quality-frameworks) | 🟡 | Data engineering | [wshobson/agents](https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/data-engineering/skills/data-quality-frameworks) | MIT |
| [`dbt-transformation-patterns`](skills/dbt-transformation-patterns) | 🟡 | Data engineering | [wshobson/agents](https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/data-engineering/skills/dbt-transformation-patterns) | MIT |
| [`dependency-upgrade`](skills/dependency-upgrade) | 🟡 | Engineering discipline | [wshobson/agents](https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/framework-migration/skills/dependency-upgrade) | MIT |
| [`durable-objects`](skills/durable-objects) | 🟡 | DevOps / deployment | [cloudflare/skills](https://github.com/cloudflare/skills/tree/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/durable-objects) | Apache-2.0 |
| [`embedding-strategies`](skills/embedding-strategies) | 🟡 | AI/ML | [wshobson/agents](https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/llm-application-dev/skills/embedding-strategies) | MIT |
| [`error-handling-patterns`](skills/error-handling-patterns) | 🟡 | Engineering discipline | [wshobson/agents](https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/developer-essentials/skills/error-handling-patterns) | MIT |
| [`faiss`](skills/faiss) | 🟡 | AI/ML | [Orchestra-Research/AI-Research-SKILLs](https://github.com/Orchestra-Research/AI-Research-SKILLs/tree/773a52944ba4747a18bd4ae9ade53fff041adcbc/15-rag/faiss) | MIT |
| [`fastapi-templates`](skills/fastapi-templates) | 🟡 | Database / backend | [wshobson/agents](https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/api-scaffolding/skills/fastapi-templates) | MIT |
| [`frontend-design`](skills/frontend-design) | 🟡 | Design / frontend | [anthropics/skills](https://github.com/anthropics/skills/tree/719bc4d770751e89b8937629f83a2f87bcdef070/skills/frontend-design) | Apache-2.0 |
| [`gemini-api-dev`](skills/gemini-api-dev) | 🟡 | AI/ML | [google-gemini/gemini-skills](https://github.com/google-gemini/gemini-skills/tree/f4f25e3c8b55af599231b0a00f97dfd56d031cb2/skills/gemini-api-dev) | Apache-2.0 |
| [`gemini-embeddings-rag`](skills/gemini-embeddings-rag) | 🟡 | AI/ML | [google-gemini/gemini-skills](https://github.com/google-gemini/gemini-skills/tree/f4f25e3c8b55af599231b0a00f97dfd56d031cb2/skills/gemini-embeddings-rag) | Apache-2.0 |
| [`gemini-live-api-dev`](skills/gemini-live-api-dev) | 🟡 | AI/ML | [google-gemini/gemini-skills](https://github.com/google-gemini/gemini-skills/tree/f4f25e3c8b55af599231b0a00f97dfd56d031cb2/skills/gemini-live-api-dev) | Apache-2.0 |
| [`gh-address-comments`](skills/gh-address-comments) | 🔵 | Engineering discipline | [openai/skills](https://github.com/openai/skills/tree/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/gh-address-comments) | Apache-2.0 |
| [`gh-fix-ci`](skills/gh-fix-ci) | 🔵 | DevOps / deployment | [openai/skills](https://github.com/openai/skills/tree/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/gh-fix-ci) | Apache-2.0 |
| [`git-advanced-workflows`](skills/git-advanced-workflows) | 🟡 | Engineering discipline | [wshobson/agents](https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/developer-essentials/skills/git-advanced-workflows) | MIT |
| [`hf-cli`](skills/hf-cli) | 🔵 | AI/ML | [huggingface/skills](https://github.com/huggingface/skills/tree/a59341a672191f53d63157755606af3c3c3b2194/skills/hf-cli) | Apache-2.0 |
| [`hf-mem`](skills/hf-mem) | 🟡 | AI/ML | [huggingface/skills](https://github.com/huggingface/skills/tree/a59341a672191f53d63157755606af3c3c3b2194/skills/hf-mem) | Apache-2.0 |
| [`huggingface-datasets`](skills/huggingface-datasets) | 🟡 | AI/ML | [huggingface/skills](https://github.com/huggingface/skills/tree/a59341a672191f53d63157755606af3c3c3b2194/skills/huggingface-datasets) | Apache-2.0 |
| [`huggingface-gradio`](skills/huggingface-gradio) | 🟡 | AI/ML | [huggingface/skills](https://github.com/huggingface/skills/tree/a59341a672191f53d63157755606af3c3c3b2194/skills/huggingface-gradio) | Apache-2.0 |
| [`huggingface-papers`](skills/huggingface-papers) | 🟡 | AI/ML | [huggingface/skills](https://github.com/huggingface/skills/tree/a59341a672191f53d63157755606af3c3c3b2194/skills/huggingface-papers) | Apache-2.0 |
| [`huggingface-spaces`](skills/huggingface-spaces) | 🔵 | AI/ML | [huggingface/skills](https://github.com/huggingface/skills/tree/a59341a672191f53d63157755606af3c3c3b2194/skills/huggingface-spaces) | Apache-2.0 |
| [`huggingface-trackio`](skills/huggingface-trackio) | 🟡 | AI/ML | [huggingface/skills](https://github.com/huggingface/skills/tree/a59341a672191f53d63157755606af3c3c3b2194/skills/huggingface-trackio) | Apache-2.0 |
| [`hybrid-search-implementation`](skills/hybrid-search-implementation) | 🟡 | AI/ML | [wshobson/agents](https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/llm-application-dev/skills/hybrid-search-implementation) | MIT |
| [`jupyter-notebook`](skills/jupyter-notebook) | 🔵 | Engineering discipline | [openai/skills](https://github.com/openai/skills/tree/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/jupyter-notebook) | Apache-2.0 |
| [`llm-evaluation`](skills/llm-evaluation) | 🟡 | AI/ML | [wshobson/agents](https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/llm-application-dev/skills/llm-evaluation) | MIT |
| [`mcp-builder`](skills/mcp-builder) | 🟡 | AI/ML agent frameworks | [anthropics/skills](https://github.com/anthropics/skills/tree/719bc4d770751e89b8937629f83a2f87bcdef070/skills/mcp-builder) | Apache-2.0 |
| [`netlify-deploy`](skills/netlify-deploy) | 🔵 | DevOps / deployment | [openai/skills](https://github.com/openai/skills/tree/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/netlify-deploy) | Apache-2.0 |
| [`nextjs-app-router-patterns`](skills/nextjs-app-router-patterns) | 🟡 | Design / frontend | [wshobson/agents](https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/frontend-mobile-development/skills/nextjs-app-router-patterns) | MIT |
| [`openapi-spec-generation`](skills/openapi-spec-generation) | 🟡 | Engineering discipline | [wshobson/agents](https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/documentation-generation/skills/openapi-spec-generation) | MIT |
| [`postgresql-table-design`](skills/postgresql-table-design) | 🟡 | Database / backend | [wshobson/agents](https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/database-design/skills/postgresql-table-design) | MIT |
| [`react-state-management`](skills/react-state-management) | 🟡 | Design / frontend | [wshobson/agents](https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/frontend-mobile-development/skills/react-state-management) | MIT |
| [`render-deploy`](skills/render-deploy) | 🔵 | DevOps / deployment | [openai/skills](https://github.com/openai/skills/tree/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/render-deploy) | Apache-2.0 |
| [`ruff`](skills/ruff) | 🟡 | Engineering discipline | [astral-sh/agent-plugins](https://github.com/astral-sh/agent-plugins/tree/5909ea5a409ca1c5cd089c5129fcd0c3467cf67f/plugins/astral/skills/ruff) | MIT |
| [`security-best-practices`](skills/security-best-practices) | 🟡 | Security | [openai/skills](https://github.com/openai/skills/tree/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/security-best-practices) | Apache-2.0 |
| [`security-threat-model`](skills/security-threat-model) | 🔵 | Security | [openai/skills](https://github.com/openai/skills/tree/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/security-threat-model) | Apache-2.0 |
| [`skill-creator`](skills/skill-creator) | 🔵 | Planning & workflow | [anthropics/skills](https://github.com/anthropics/skills/tree/719bc4d770751e89b8937629f83a2f87bcdef070/skills/skill-creator) | Apache-2.0 |
| [`spark-optimization`](skills/spark-optimization) | 🟡 | Data engineering | [wshobson/agents](https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/data-engineering/skills/spark-optimization) | MIT |
| [`sql-optimization-patterns`](skills/sql-optimization-patterns) | 🟡 | Database / backend | [wshobson/agents](https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/developer-essentials/skills/sql-optimization-patterns) | MIT |
| [`supabase-postgres-best-practices`](skills/supabase-postgres-best-practices) | 🟡 | Database / backend | [supabase/agent-skills](https://github.com/supabase/agent-skills/tree/c9be0e931b7930f7d02126d04774d904c381e7d7/skills/supabase-postgres-best-practices) | MIT |
| [`tailwind-design-system`](skills/tailwind-design-system) | 🟡 | Design / frontend | [wshobson/agents](https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/frontend-mobile-development/skills/tailwind-design-system) | MIT |
| [`train-sentence-transformers`](skills/train-sentence-transformers) | 🟡 | AI/ML | [huggingface/skills](https://github.com/huggingface/skills/tree/a59341a672191f53d63157755606af3c3c3b2194/skills/train-sentence-transformers) | Apache-2.0 |
| [`transformers-js`](skills/transformers-js) | 🟡 | AI/ML | [huggingface/skills](https://github.com/huggingface/skills/tree/a59341a672191f53d63157755606af3c3c3b2194/skills/transformers-js) | Apache-2.0 |
| [`trl-training`](skills/trl-training) | 🟡 | AI/ML | [huggingface/skills](https://github.com/huggingface/skills/tree/a59341a672191f53d63157755606af3c3c3b2194/skills/trl-training) | Apache-2.0 |
| [`ty`](skills/ty) | 🟡 | Engineering discipline | [astral-sh/agent-plugins](https://github.com/astral-sh/agent-plugins/tree/5909ea5a409ca1c5cd089c5129fcd0c3467cf67f/plugins/astral/skills/ty) | MIT |
| [`typescript-advanced-types`](skills/typescript-advanced-types) | 🟡 | Engineering discipline | [wshobson/agents](https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/javascript-typescript/skills/typescript-advanced-types) | MIT |
| [`uv`](skills/uv) | 🟡 | Engineering discipline | [astral-sh/agent-plugins](https://github.com/astral-sh/agent-plugins/tree/5909ea5a409ca1c5cd089c5129fcd0c3467cf67f/plugins/astral/skills/uv) | MIT |
| [`vllm`](skills/vllm) | 🟡 | AI/ML | [Orchestra-Research/AI-Research-SKILLs](https://github.com/Orchestra-Research/AI-Research-SKILLs/tree/773a52944ba4747a18bd4ae9ade53fff041adcbc/12-inference-serving/vllm) | MIT |
| [`wcag-audit-patterns`](skills/wcag-audit-patterns) | 🟡 | Design / frontend | [wshobson/agents](https://github.com/wshobson/agents/tree/6bd882757248cbe78282d8625b61fec169bf3045/plugins/accessibility-compliance/skills/wcag-audit-patterns) | MIT |
| [`web-perf`](skills/web-perf) | 🔵 | DevOps / deployment | [cloudflare/skills](https://github.com/cloudflare/skills/tree/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/web-perf) | Apache-2.0 |
| [`workers-best-practices`](skills/workers-best-practices) | 🟡 | DevOps / deployment | [cloudflare/skills](https://github.com/cloudflare/skills/tree/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/workers-best-practices) | Apache-2.0 |
| [`workers-profiling`](skills/workers-profiling) | 🔵 | DevOps / deployment | [cloudflare/skills](https://github.com/cloudflare/skills/tree/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/workers-profiling) | Apache-2.0 |
| [`wrangler`](skills/wrangler) | 🔵 | DevOps / deployment | [cloudflare/skills](https://github.com/cloudflare/skills/tree/632f781b4a1f889050af7dbf70e83375135ba1ad/skills/wrangler) | Apache-2.0 |

## What we deliberately left out

- **`dispatching-parallel-agents`, `subagent-driven-development`, `using-git-worktrees`** (from `obra/superpowers`) — depend on Claude Code's subagent dispatch and persistent local git worktrees. Dead weight in claude.ai chat.
- **Most GitHub PR-review skills** (`aidankinzett/claude-git-pr-skill`, `SpillwaveSolutions/pr-reviewer-skill`, `maddevsio/ai-review-skill`) — all require an authenticated local `gh` CLI.
- **`career-ops` and its forks** — need Playwright browser automation and persistent local application-tracking state.
- **Most "MERN stack" skill searches** — turned out to be course/roadmap content, not actual Skills.
- **The rest of `obra/superpowers`** (`using-superpowers`, `finishing-a-development-branch`, `dispatching-parallel-agents`, `subagent-driven-development`, `using-git-worktrees`) — either meta-skills whose only job is invoking other skills, or too deeply built around Claude Code's subagent/worktree model to be honestly labeled 🟢 or even 🟡.
- **~90 skills in `Orchestra-Research/AI-Research-SKILLs`** covering distributed training, fine-tuning (LoRA/QLoRA), quantization, and mechanistic interpretability — genuinely excellent if you're training or fine-tuning your own models, but not relevant to building applications on top of hosted LLM APIs, which is what this repo's audience is actually doing.
- **~16 unused skills in `Paramchoudhary/ResumeSkills`** (academic-cv-builder, executive-resume-writer, offer-comparison-analyzer, salary-negotiation-prep, reference-list-builder, career-changer-translator, etc.) — aimed at later-career or post-offer stages, not the active-application stage this repo targets.
- **6 of 9 skills in `full-stack-skills/testing-skills`** (jest, junit, cypress, selenium, appium, detox) — overlap with what's already covered (Vitest > Jest for modern Vite projects), or target Java/mobile-native stacks outside this repo's web/AI focus.
- **Jest and Cypress specifically** — kept only Vitest and Playwright since they're the more current choice for Vite-based projects and cross-browser E2E respectively; including near-duplicate frameworks doesn't add real value.
- **~230 of 240+ skills in `Mindrally/skills`** — a converted-from-Cursor-rules mega-repo covering Kubernetes, Terraform, every cloud provider, every ORM, every testing framework. Only pulled Docker/MongoDB/Supabase since those match this repo's actual stack; the rest is enterprise-infra territory (Kubernetes, multi-cloud IaC) outside scope.

## Contributing

See [CONTRIBUTORS.md](CONTRIBUTORS.md) for contributor credits and [PLATFORMS.md](PLATFORMS.md) for platform-specific setup and verification limits.

Found a skill that's genuinely useful and works in claude.ai chat (not just Claude Code)? Open a PR with:
1. The skill folder under `skills/<name>/`
2. A zipped copy under `downloads/<name>.zip`
3. A row in the relevant README table with compat badge + source attribution

Please don't submit skills you haven't personally read in full — see the [Snyk audit](https://github.com/obviousworks/Claude-AI-skills-collection-2026) linked above for why that matters.

## License

This repo's own content (README, categorization, trimming) is MIT. Each skill retains its original upstream license — see the table above and each skill folder for details. This is a redistribution/curation project, not original authorship of the skill content itself.
