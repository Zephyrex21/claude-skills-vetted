# Platform compatibility

SkillVault packages use the Agent Skills directory format: a named folder with a SKILL.md manifest and optional resources. The validator checks the manifest, catalog, license presence, exact archive contents, and source metadata for previews. See [VETTING.md](VETTING.md) for the distinction between source-screened previews and the original collection. It does not prove runtime behavior or safety.

| Platform | Status | Setup |
| --- | --- | --- |
| Claude.ai | Existing curated green/yellow/blue classification | Upload the skill ZIP in settings where supported |
| Claude Code | Existing local installation workflow | Copy the skill directory to ~/.claude/skills/ |
| Codex | Format validated; runtime untested | Copy the skill directory into ~/.codex/skills/ for personal use |
| Google Antigravity | Format validated; runtime untested | Copy the skill directory into ~/.gemini/config/skills/ or workspace .agents/skills/ |

On Windows, the tilde denotes your user profile. Copy the directory itself, not just SKILL.md. Review every skill and its license before installing. Some skills require tools, credentials, packages, or manual setup that may not exist in your agent environment. Avoid enabling all skills blindly.

## Reproducible verification

1. Run `python -m pip install -r requirements-dev.txt` and `python scripts/validate_skills.py`.
2. Install a single skill in the target platform, restart/reload it as necessary, and confirm it is discoverable.
3. Ask a matching task and an unrelated task; record whether the intended skill activates and whether its tools work.
4. Record the platform/version, skill commit, prompts (without private data), expected/observed results, date, and any limitations in a PR before changing the runtime status.

Official references: [Codex skills testing](https://developers.openai.com/blog/eval-skills), [Antigravity agent skills](https://antigravity.google/docs/skills/), [Agent Skills specification](https://agentskills.io/specification).
