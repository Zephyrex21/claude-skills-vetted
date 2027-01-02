# FAQ

**Do I need a paid Claude plan to use these?**
Yes, for claude.ai uploads — Skills require Pro/Max/Team/Enterprise with Code execution enabled. For Claude Code, skills work regardless of plan tier since Claude Code has its own access model.

**What does the 🟡 "Chat-partial" badge actually mean?**
The skill's core guidance works fine in claude.ai chat, but some specific sections reference things that need Claude Code (subagent dispatch, persistent local git worktrees, a script that assumes a `gh` CLI session). You still get most of the value — just not that one sub-feature. Each 🟡 entry in the README says exactly what's affected.

**Why isn't a skill I want fully included — why did you only take 3 of 20 skills from a repo?**
Because this repo optimizes for relevance and quality over count. If a source repo has 90 skills for fine-tuning your own LLMs and this repo's audience is building apps on top of hosted APIs, including all 90 would just be noise. See "What we deliberately left out" in the main README for the specific reasoning per repo.

**Can I use these with Claude Code, Cursor, or other agents instead of claude.ai?**
Most of them, yes — the `SKILL.md` format is a shared standard. Drop the `skills/<name>/` folder into wherever your tool looks for skills (`~/.claude/skills/` for Claude Code, `.agents/skills/` for some others). The `downloads/*.zip` files are specifically packaged for claude.ai's uploader, but the underlying content works elsewhere too — except for skills marked 🔵 Claude Code-only, which won't do anything useful outside Claude Code by design.

**My skill upload got rejected with a frontmatter error. Why?**
claude.ai's uploader only accepts these YAML frontmatter fields: `name`, `description`, `license`, `compatibility`, `metadata`, `allowed-tools`. Anything else (`version`, `author`, `tags`, `dependencies`, `argument-hint`) causes a rejection. Every skill in this repo has already been stripped of disallowed fields — if you're pulling a skill from somewhere else, check this first.

**My skill upload got rejected saying the name contains a reserved word.**
`claude` is a known reserved word claude.ai blocks in skill names — see `design-studio` in this repo, which was renamed from `claude-design` for exactly this reason. If you hit this with a skill not from this repo, just rename the `name:` field in the frontmatter and re-zip.

**How do I know a skill here is actually safe?**
Every skill was read in full before inclusion — see `CONTRIBUTING.md` for the exact checklist used. That said, read `SECURITY.md`'s "Scope limits" section — this repo snapshots skills at time of inclusion; it doesn't continuously re-audit upstream repos after the fact.

**How do I add my own skill to this repo?**
See `CONTRIBUTING.md`. Short version: read the whole thing, strip disallowed frontmatter, verify the actual LICENSE file (don't guess), zip it, add a README row, open a PR. The CI workflow (`.github/workflows/validate-skills.yml`) will catch most structural mistakes automatically.

**Why MIT for this repo but some individual skills have different licenses?**
This repo's own original work (README, categorization, trimming decisions) is MIT. Each individual skill keeps its own upstream license — most are MIT, but `ci-cd-pipelines` is CC BY-NC-SA 4.0 (non-commercial, share-alike). Check the license column in the README before reusing anything commercially.

**A skill stopped working / seems outdated. What do I do?**
Open an issue using the "Report a problem with an existing skill" template. If it's a security concern, say so explicitly — see `SECURITY.md`.

## Can I use these skills with Codex or Google Antigravity?

See [PLATFORMS.md](PLATFORMS.md). The manifest and ZIP structure are validated; platform-specific runtime behavior is not guaranteed.
