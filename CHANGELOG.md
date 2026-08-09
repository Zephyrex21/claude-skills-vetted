# Changelog

All notable changes to this repo are tracked here. Format loosely follows [Keep a Changelog](https://keepachangelog.com/).

## [Unreleased]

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
