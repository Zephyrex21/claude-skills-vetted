# Contributing to SkillVault

Thanks for wanting to add a skill. The bar here is higher than "found it on GitHub" — that's the whole point of this repo. Please work through this checklist before opening a PR.

## The vetting checklist

This is the required process for fully vetted skills; previews have an explicitly incomplete review. Don't skip steps.

- [ ] **Read the entire `SKILL.md`**, not just the description. If the skill has `references/` or `scripts/` folders, skim those too.
- [ ] **Check the frontmatter.** claude.ai's uploader only accepts these YAML fields: `name`, `description`, `license`, `compatibility`, `metadata`, `allowed-tools`. Anything else (`version`, `author`, `tags`, `dependencies`, `argument-hint`) will cause the upload to fail — strip it out.
- [ ] **Check the skill name isn't a reserved word.** `claude` (and likely other reserved terms) will be rejected by claude.ai's uploader. Rename in the frontmatter if needed and note the rename in the README, like we did for `design-studio` (originally `claude-design`).
- [ ] **Identify Claude Code-only dependencies.** Does it require: a `gh` CLI session, persistent local git state (worktrees, branches across sessions), subagent dispatch, or browser automation (Playwright)? If yes, it's 🔵 Claude Code-only — still fine to include, just label it honestly, don't call it 🟢.
- [ ] **Trim bloat.** If a skill ships 20 language/topic guides and only 3-4 are broadly useful, don't include the rest. Say what you cut and why in the PR description.
- [ ] **Verify referenced scripts actually exist.** We found one skill (`ci-cd-pipelines`) whose `SKILL.md` references a script that isn't in the repo. We kept the skill (the guidance is still good) but flagged it clearly. Do the same if you find similar gaps — don't silently drop the skill or silently ignore the gap.
- [ ] **Check the actual LICENSE file**, not just what the README claims. Open the file. Confirm the SPDX identifier. If there's no LICENSE file at all, say so explicitly rather than guessing "MIT" because that's the default assumption.
- [ ] **Test it once, for real.** Load the skill and give it a task that should trigger it. Confirm it actually changes behavior, not just that the file parses.

## Preview intake

A source-screened preview may be published with explicit incomplete-review status, a pinned upstream revision, original license, SOURCE.md and passing package checks. It is not fully vetted or runtime-verified. Follow [VETTING.md](VETTING.md) and complete the full checklist before promotion.

## Security

This repo exists partly *because* a large fraction of publicly listed Claude Skills have documented security issues (see README for the audit citation). Do not submit:
- Skills with obfuscated code, base64-encoded logic, or scripts that phone home to unclear endpoints
- Skills from anonymous/throwaway accounts with no other repos or history
- Skills you haven't personally read line by line

If you find something *already in this repo* that looks unsafe on closer inspection, please open an issue immediately rather than a PR — see [SECURITY.md](SECURITY.md).

## PR structure

1. Skill folder under `skills/<name>/` (trimmed, frontmatter-clean)
2. Matching zip under `downloads/<name>.zip`
3. A `LICENSE` file inside the skill folder, copied from the actual source repo
4. One new row in the relevant table in `README.md` — include the compat badge, a one-line description, source link, and verified license
5. If you left something out of a source repo, add a line to "What we deliberately left out" if it's a broader pattern (e.g. "all skills needing X")

## What we're not looking for

- Skill *lists* or links without the folder/zip/verification work done
- Skills that duplicate something already here unless yours is meaningfully better
- Anything requiring a paid API key or service with no free tier, unless clearly labeled

Small, well-documented PRs get merged fast. Large PRs bundling 10 unrelated skills take longer to review.

## Cross-platform verification

Run `python scripts/validate_skills.py` and `python -m unittest discover -s tests`. Catalog platform status must distinguish format validation from actual runtime evidence. Never mark a platform runtime-verified without a reproducible test record. Do not run contributor-supplied scripts until reviewed.
