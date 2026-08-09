# Security Policy

This repo exists specifically because a large share of publicly available Claude Skills have real security problems — an industry audit of ~4,000 skills found 36% had at least one flaw, 13.4% had critical issues, and 76 were confirmed malicious (credential theft, backdoors, data exfiltration). See `README.md` for the full citation.

Given that, security here isn't an afterthought — it's the point.

## What we already check for every skill in this repo

- Full read of every `SKILL.md` and any referenced scripts before inclusion
- No obfuscated code, no base64-encoded logic, no unexplained network calls
- No skills from anonymous or single-commit throwaway accounts
- Verified upstream license and source repo, linked in `README.md`

## Reporting a problem with a skill already in this repo

If you find something in `skills/` or `downloads/` that:
- Executes unexpected network requests
- Reads/writes files outside its stated scope
- Contains obfuscated or minified logic that doesn't match its stated purpose
- Was updated upstream in a way that introduces new risk

**Please open a GitHub Issue immediately**, tagged `security`. Include:
1. Which skill (folder name)
2. What you found and where in the file
3. The upstream commit/version if known

Do not open a public PR that removes the skill silently — flag it first so others using it are warned quickly.

## Reporting a problem with this repo's own tooling

There's no custom code here beyond markdown skill files, so the main risk surface is the skills themselves, not repo infrastructure. If you still find something (e.g. a supply-chain issue in an upstream repo we linked), open an issue the same way.

## Scope limits — please read

This repo curates and redistributes third-party Skills. We vet what we can see (the file contents at time of inclusion), but we don't control upstream repos after the fact. If an upstream source repo is later compromised or changes maintainers, a skill already copied into `skills/` here is a snapshot — it won't automatically pick up malicious upstream changes, but it also won't automatically get upstream security fixes either. Check the "last verified" note in each skill's PR/commit history if you're relying on this for anything sensitive.
