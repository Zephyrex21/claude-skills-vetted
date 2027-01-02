#!/usr/bin/env bash
# Compatibility wrapper: choose skills explicitly. Never install all by default.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DEST="${CLAUDE_SKILLS_DIR:-$HOME/.claude/skills}"
PYTHON="${PYTHON:-python}"
targets=()
preview=()
while [[ $# -gt 0 ]]; do
  case "$1" in
    --list) exec "$PYTHON" "$ROOT/scripts/install_skill.py" --list ;;
    --dest) [[ $# -ge 2 ]] || { echo "Missing --dest value" >&2; exit 2; }; DEST="$2"; shift 2 ;;
    --allow-preview) preview=(--allow-preview); shift ;;
    -h|--help) echo "Usage: $0 [--dest DIRECTORY] [--allow-preview] SKILL [SKILL ...] or --list"; exit 0 ;;
    -*) echo "Unknown option: $1" >&2; exit 2 ;;
    *) targets+=("$1"); shift ;;
  esac
done
if [[ ${#targets[@]} -eq 0 ]]; then
  echo "Choose a skill explicitly; use --list to see available skills." >&2
  exit 2
fi
for name in "${targets[@]}"; do
  "$PYTHON" "$ROOT/scripts/install_skill.py" --platform claude-code --destination "$DEST" "${preview[@]}" -- "$name"
done
