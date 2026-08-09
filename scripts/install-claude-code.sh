#!/usr/bin/env bash
#
# install-claude-code.sh — copy skills from this repo into your Claude Code
# skills directory (~/.claude/skills/ by default).
#
# claude.ai chat users: this script isn't for you — use the Settings > Skills
# > Upload flow with the zips in downloads/ instead. See README.md.
#
# Usage:
#   ./scripts/install-claude-code.sh                     # install everything
#   ./scripts/install-claude-code.sh vitest docker        # install specific skills
#   ./scripts/install-claude-code.sh --list                # list available skills, don't install
#   ./scripts/install-claude-code.sh --dest /custom/path    # install elsewhere
#
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SKILLS_DIR="$REPO_ROOT/skills"
DEST="${CLAUDE_SKILLS_DIR:-$HOME/.claude/skills}"
LIST_ONLY=0
TARGETS=()

while [[ $# -gt 0 ]]; do
  case "$1" in
    --list)
      LIST_ONLY=1
      shift
      ;;
    --dest)
      DEST="$2"
      shift 2
      ;;
    -h|--help)
      grep '^#' "$0" | sed 's/^#//; s/^ //'
      exit 0
      ;;
    *)
      TARGETS+=("$1")
      shift
      ;;
  esac
done

if [[ ! -d "$SKILLS_DIR" ]]; then
  echo "Error: couldn't find skills/ directory at $SKILLS_DIR" >&2
  echo "Run this script from inside the cloned repo, or via ./scripts/install-claude-code.sh" >&2
  exit 1
fi

if [[ "$LIST_ONLY" -eq 1 ]]; then
  echo "Available skills:"
  for d in "$SKILLS_DIR"/*/; do
    name="$(basename "$d")"
    # Handle both single-line ("description: text") and YAML block-scalar
    # ("description: >-" followed by indented lines) formats.
    raw="$(grep -m1 '^description:' "$d/SKILL.md" 2>/dev/null | sed 's/description: *//')"
    if [[ "$raw" == ">-" || "$raw" == "|-" || "$raw" == ">" || "$raw" == "|" || -z "$raw" ]]; then
      desc="$(awk '/^description:/{f=1; next} f && /^[a-zA-Z_-]+:/{exit} f && NF{print; exit}' "$d/SKILL.md" | sed 's/^ *//')"
    else
      desc="$raw"
    fi
    desc="$(echo "$desc" | cut -c1-80)"
    printf "  %-32s %s\n" "$name" "$desc"
  done
  exit 0
fi

mkdir -p "$DEST"

if [[ ${#TARGETS[@]} -eq 0 ]]; then
  echo "No skills specified — installing all $(ls -d "$SKILLS_DIR"/*/ | wc -l | tr -d ' ') skills to $DEST"
  echo "(use --list to see names, or pass specific skill names as arguments)"
  echo
  for d in "$SKILLS_DIR"/*/; do
    name="$(basename "$d")"
    cp -r "$d" "$DEST/$name"
    echo "  installed: $name"
  done
else
  for name in "${TARGETS[@]}"; do
    src="$SKILLS_DIR/$name"
    if [[ ! -d "$src" ]]; then
      echo "  skipped (not found): $name — try --list to see available names" >&2
      continue
    fi
    cp -r "$src" "$DEST/$name"
    echo "  installed: $name"
  done
fi

echo
echo "Done. Skills are in $DEST — Claude Code will pick them up automatically."
