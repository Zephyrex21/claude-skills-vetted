# Review status and provenance

SkillVault contains the original curated collection and new source-screened previews. A preview is an explicitly incomplete vetting stage, not a security certification, endorsement, or claim of platform compatibility.

## Expansion checkpoints

| Version | Total packages | Original curated | Source-screened previews |
|---|---:|---:|---:|
| 1.4.0 | 60 | 43 | 17 |
| 1.5.0 | 80 | 43 | 37 |
| 2.0.0 | 100 | 43 | 57 |

Each new package has SOURCE.md with its pinned repository revision, original manifest Git blob, license, modifications and known limitations. The original upstream files were retrieved against the source tree and Git blob hashes before normalization, including reference files and optional helpers. MIT or Apache-2.0 license texts were checked and retained. Manifests were normalized and an explicit safety notice added. Each ZIP was rebuilt deterministically and checked against its on-disk skill folder.

Static screening checked for credential-like strings, obvious remote shell pipelines, selected risky commands, executable syntax, and literal relative Markdown links in the main instructions. This is incomplete by design: examples and scripts are not automatically executed, some legitimate upstream examples use remote installers, network tools or subprocesses, and static screening cannot prove a skill is safe. Upstream example links may point to files in an example project rather than a package. Per-skill notes explain identified caveats.

## Before promoting a preview

- Read every source and reference file line by line and review any executable helpers.
- Verify all required resources, dependencies, permissions and costs.
- Install one skill in a clean agent environment, test a relevant and irrelevant prompt, and record actual outcomes with version and commit.
- Exercise local helpers using synthetic data or mock services after review; never use production secrets or unapproved paid compute.
- Record platform-specific limitations and security findings in a PR. Do not mark any preview fully vetted solely on the basis of CI.

The catalog's Claude labels are conservative guidance-based estimates for previews. The Codex and Antigravity labels initially described format validation only; see the v2.1.0 evidence below for discovery results. No new package was executed as part of this intake. Inspect the source and license before installation.

## v2.1.0 evidence and review queue

All 100 packages passed metadata discovery using the actual Codex CLI on Linux in a temporary workspace. The [evidence](evidence/codex-discovery.json) records the CLI version and package hashes; the validator rejects stale claims. This is **discovery only**, not model activation, task completion, runtime safety or a manual review. Claude Code, Claude.ai and Antigravity behavior testing remains outstanding. All 57 previews retain their preview designation.

For each candidate promotion, attach a review record with name, ZIP SHA-256, reviewer, date, complete file review outcome, dependencies/permissions, matching prompt and unrelated prompt, expected and observed behavior for each tested platform, fixture/command outcome and limitations. Do not include credentials or private data. Obtain maintainer review before modifying the status.

Weekly upstream monitoring compares pinned directory entries (including child-tree hashes) to the source repository's default branch. It reports drift/unavailability in Actions and an artifact, never modifying packages automatically. Original entries without pinned directory provenance are reported as unpinned rather than silently treated as current. Repository-level license changes outside the skill directory are not covered; recheck the license during review.
