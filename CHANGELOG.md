# Changelog

All notable changes to this repo are tracked here. Format loosely follows [Keep a Changelog](https://keepachangelog.com/).

## [2.1.0] — 2027-01-02

- Verified metadata discovery of all 100 packages with Codex CLI 0.172.0-alpha.2 on Linux; evidence bound to ZIP checksums.
- Added non-executing, no-overwrite installer for Claude Code, Codex and Antigravity; cross-OS CI and layout tests.
- Added weekly upstream directory-drift reports (no automatic imports).
- Added task/category recommendations, relevance ranking, related skills, and platform-specific install commands to the website.
- All 57 previews remain previews; no actual agent task execution or completed full manual review is claimed.

## [2.0.0] — 2027-01-02

### Added
- 20 source-screened preview packages; collection total 100.
- Pinned upstream source and license, package checks, explicit preview status and per-skill provenance. Runtime and full manual vetting pending.
- Skills: `wcag-audit-patterns`, `nextjs-app-router-patterns`, `react-state-management`, `tailwind-design-system`, `error-handling-patterns`, `git-advanced-workflows`, `dependency-upgrade`, `typescript-advanced-types`, `architecture-decision-records`, `openapi-spec-generation`, `airflow-dag-patterns`, `data-quality-frameworks`, `dbt-transformation-patterns`, `spark-optimization`, `llm-evaluation`, `embedding-strategies`, `hybrid-search-implementation`, `faiss`, `chroma`, `vllm`.

## [1.5.0] — 2027-01-02

### Added
- 20 source-screened preview packages; collection total 80.
- Pinned upstream source and license, package checks, explicit preview status and per-skill provenance. Runtime and full manual vetting pending.
- Skills: `web-perf`, `workers-best-practices`, `wrangler`, `durable-objects`, `workers-profiling`, `gh-fix-ci`, `render-deploy`, `netlify-deploy`, `gh-address-comments`, `jupyter-notebook`, `cli-creator`, `security-threat-model`, `hf-cli`, `huggingface-gradio`, `huggingface-spaces`, `gemini-live-api-dev`, `fastapi-templates`, `api-design-principles`, `postgresql-table-design`, `sql-optimization-patterns`.

## [1.4.0] — 2027-01-02

### Added
- 17 source-screened preview packages; collection total 60.
- Pinned upstream source and license, package checks, explicit preview status and per-skill provenance. Runtime and full manual vetting pending.
- Skills: `frontend-design`, `skill-creator`, `mcp-builder`, `uv`, `ruff`, `ty`, `hf-mem`, `huggingface-datasets`, `huggingface-papers`, `huggingface-trackio`, `trl-training`, `train-sentence-transformers`, `transformers-js`, `gemini-api-dev`, `gemini-embeddings-rag`, `supabase-postgres-best-practices`, `security-best-practices`.

### Site improvements
- Purple–orange theme, GPU-free isometric SVG hero, stable two-line headline, responsive navigation, review-status filters and provenance in skill details.
- Windows-incompatible ZIP path checks contributed by [@codeser](https://github.com/codeser) in [PR #3](https://github.com/Zephyrex21/claude-skills-vetted/pull/3).

## [1.3.0] — 2027-01-02

### Added
- Offline `salary-research` skill contributed by [@codeser](https://github.com/codeser) in [PR #1](https://github.com/Zephyrex21/claude-skills-vetted/pull/1), bringing the collection to 43 skills.
- Contributor recognition, searchable static skill catalog, and free GitHub Pages deployment workflow.
- Codex and Google Antigravity installation guidance and format-validation metadata (runtime verification remains outstanding).
- Versioned GitHub release workflow with SHA-256 download checksums.

### Fixed
- Corrected the manifest names of `langchain-agents` and `pinecone-rag` to match their directories; refreshed their ZIPs.
- Added strict catalog, manifest, and ZIP safety checks plus validator regression tests.
- Clarified the difference between curated compatibility classifications, format validation, and actual runtime testing.

## [1.2.0] — 2026-08-09

### Added — 10 new skills (32 → 42)

**Testing** (full-stack-skills/testing-skills, Apache-2.0)
- `vitest`, `pytest`, `playwright` — 🟢. Selected 3 of 9 available (skipped jest/junit/cypress/selenium/appium/detox as redundant or off-stack)

**Database / backend**
- `docker`, `mongodb-development`, `supabase-development` (Mindrally/skills, Apache-2.0) — 🟢. Selected 3 of 240+ available in that repo, scoped to this repo's actual stack
- `prisma-client-api`, `prisma-database-setup` (prisma/skills — **official Prisma org repo**, MIT) — 🟢. Targets Prisma 7.9.x/7.6.x

**Security**
- `auth-implementation-patterns`, `secrets-management` (wshobson/agents, MIT, 38.6K★ upstream) — 🟢

### Notes
- All frontmatter on these 10 was already compliant — no stripping needed this round
- Repo skill count corrected: earlier version undercounted by not merging the original 14 into the working tree before packaging batch 2

## [1.1.0] — 2026-08-09

### Added — 18 new skills (14 → 32)

**Planning & workflow** (obra/superpowers, MIT)
- `brainstorming`, `receiving-code-review` — 🟢 fully self-contained
- `writing-plans`, `executing-plans`, `requesting-code-review`, `writing-skills` — 🟡 core guidance works, some sections reference subagent dispatch/worktrees

**AI/ML agent frameworks & tooling** (Orchestra-Research/AI-Research-SKILLs, MIT)
- `llamaindex`, `crewai`, `whisper`, `clip`, `instructor`, `dspy`, `langsmith`
- Selected from a much larger 100+ skill repo — deliberately excluded distributed training, fine-tuning, and quantization skills as out of scope for API-based app development

**Career / job search** (Paramchoudhary/ResumeSkills, MIT)
- `linkedin-profile-optimizer`, `cover-letter-generator`, `resume-tailor`, `resume-ats-optimizer`, `resume-formatter`

### Notes
- All AI-Research-SKILLs entries had non-compliant frontmatter (`version`, `author`, `tags`, `dependencies`) — stripped to match claude.ai's allowed field list, same fix as `pinecone-rag`/`langchain-agents` in v1.0.0
- Two skills had `name` fields mismatched to their folder names (`crewai-multi-agent`, `langsmith-observability`) — corrected

## [1.0.0] — 2026-08-09

### Added
Initial release — 14 vetted skills across 5 categories.

**Engineering discipline**
- `test-driven-development` (from obra/superpowers, MIT)
- `systematic-debugging` (from obra/superpowers, MIT)
- `verification-before-completion` (from obra/superpowers, MIT)
- `code-review-skill` (from awesome-skills/code-review-skill, MIT) — trimmed from 21 language guides to 4 relevant ones (1.4MB → 95KB)

**Interview / system design**
- `system-design` (from git-akki/system-design-skill, MIT)
- `tech-resume-optimizer` (from Paramchoudhary/ResumeSkills, MIT)
- `resume-bullet-writer` (from Paramchoudhary/ResumeSkills, MIT)
- `interview-prep-generator` (from Paramchoudhary/ResumeSkills, MIT)

**Design / frontend**
- `design-studio` (from jiji262/claude-design-skill, MIT) — renamed from `claude-design` (reserved word conflict)
- `web-design-guidelines` (from vercel-labs/agent-skills, MIT)
- `vercel-react-best-practices` (from vercel-labs/agent-skills, MIT) — dropped a 108KB Claude Code-only `AGENTS.md` bootstrap file

**AI/ML**
- `pinecone-rag` (from Orchestra-Research/AI-Research-SKILLs, MIT)
- `langchain-agents` (from Orchestra-Research/AI-Research-SKILLs, MIT)

**DevOps / deployment**
- `ci-cd-pipelines` (from compufreq/claude-skills, **CC BY-NC-SA 4.0** — non-commercial, share-alike)

### Notes
- All frontmatter checked against claude.ai's allowed field list (`name`, `description`, `license`, `compatibility`, `metadata`, `allowed-tools`)
- All skills confirmed 🟢 chat-compatible except `ci-cd-pipelines` (🟡 — core guidance works, one referenced script doesn't exist upstream)
- Excluded categories: subagent-dispatch skills, git-worktree skills, `gh` CLI-dependent PR review skills, browser-automation career-ops tools — see README "What we deliberately left out"
