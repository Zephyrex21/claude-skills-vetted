# Platform compatibility and installation

SkillVault uses the Agent Skills directory format. A package is a named folder containing SKILL.md and resources. Review the source and license before installing; no installer runs skill instructions or helper scripts.

| Platform | User scope | Workspace scope | Evidence |
| --- | --- | --- | --- |
| Claude Code | ~/.claude/skills/ | .claude/skills/ | Package/layout checks; agent runtime untested |
| Codex | ~/.agents/skills/ | .agents/skills/ | All 100 discovered by Codex CLI 0.172.0-alpha.2 on Linux (workspace scope); model activation untested |
| Google Antigravity | ~/.gemini/config/skills/ | .agents/skills/ | Package/layout checks; agent runtime untested |
| Claude.ai | Upload ZIP via settings where supported | Not applicable | Original compatibility labels are guidance, not fresh runtime results |

## Install a single skill

Clone or update the repository, then open a terminal in its root:

```sh
git clone https://github.com/Zephyrex21/claude-skills-vetted.git
cd claude-skills-vetted
python -m pip install -r requirements-dev.txt
python scripts/install_skill.py --list
```

Use these commands (also suitable for Windows PowerShell with Python installed):

```sh
python scripts/install_skill.py test-driven-development --platform claude-code --scope user
python scripts/install_skill.py test-driven-development --platform codex --scope user
python scripts/install_skill.py test-driven-development --platform antigravity --scope user
```

Choose one platform. For project-only installation, replace `--scope user` with `--scope workspace --workspace PATH_TO_PROJECT`. Codex and Antigravity share the documented .agents/skills location, so do not install the same skill twice there. The installer checks package contents, refuses existing destinations, and requires `--allow-preview` for source-screened previews. Only add that flag after reviewing the specific preview. It does not install dependencies, authenticate with services or run code. Manually copy the complete skill folder if you prefer. For Claude.ai, inspect the skill then upload the ZIP in settings when your account supports it.

## Evidence and how to reproduce

- Run `python scripts/validate_skills.py` and `python -m unittest discover -s tests`. The test suite verifies all 100 package copies in all three platform layouts and both scopes. CI runs on Linux, Windows and macOS.
- With Codex CLI installed, run `python scripts/check_codex_discovery.py --output discovery-local.json`. It creates a temporary home/workspace, installs the packages, and requests their metadata from the real app-server. No prompts, model calls or skill code execution. The checked-in [discovery record](evidence/codex-discovery.json) binds the results to ZIP SHA-256 hashes; a changed ZIP must be retested or downgraded.
- For actual behavior, install **one** manually reviewed skill into a clean agent environment. Check its skill listing, then run a matching task and an unrelated task. Use synthetic data and mock services. Record observed behavior, relevant dependencies, versions, cost and limitations; see [VETTING.md](VETTING.md).
- No Claude/Antigravity runtime was available for this release. No preview was promoted based on discovery alone.

Official references: [Claude Code](https://code.claude.com/docs/en/skills), [Codex](https://developers.openai.com/codex/skills), [Antigravity](https://antigravity.google/docs/skills/), [Agent Skills specification](https://agentskills.io/specification).
