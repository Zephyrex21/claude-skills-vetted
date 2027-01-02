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

The catalog's Claude labels are conservative guidance-based estimates for previews. The Codex and Antigravity labels describe format validation only. No new package was executed as part of this intake. Inspect the source and license before installation.
