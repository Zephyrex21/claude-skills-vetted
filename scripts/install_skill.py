"""Install one reviewed local SkillVault package without running its contents."""
import argparse
import json
import shutil
from pathlib import Path

if __package__:
    from .validate_skills import ROOT, check_archive, read_manifest
else:
    from validate_skills import ROOT, check_archive, read_manifest

PLATFORMS = {
    'claude-code': ('.claude/skills', '.claude/skills'),
    'codex': ('.agents/skills', '.agents/skills'),
    'antigravity': ('.gemini/config/skills', '.agents/skills'),
}


def install(name, platform, scope='workspace', *, root=ROOT, workspace=None,
            home=None, allow_preview=False, destination=None):
    catalog = json.loads((root / 'catalog.json').read_text(encoding='utf-8'))
    skill = next((s for s in catalog['skills'] if s['name'] == name), None)
    if skill is None:
        raise ValueError('Unknown skill; run --list')
    if skill.get('review_status') == 'source-screened-preview' and not allow_preview:
        raise ValueError('Preview: inspect the source and license first, then pass --allow-preview')
    base = (home or Path.home()) if scope == 'user' else (workspace or Path.cwd())
    folder = root / 'skills' / name
    read_manifest(folder / 'SKILL.md', name)
    check_archive(root / 'downloads' / (name + '.zip'), folder)
    dest = (destination if destination is not None else base / PLATFORMS[platform][scope == 'workspace']) / name
    if dest.exists() or dest.is_symlink():
        raise FileExistsError(f'Refusing to overwrite {dest}')
    dest.parent.mkdir(parents=True, exist_ok=True)
    # Reserve the destination exclusively before copying; only remove our own new folder.
    dest.mkdir()
    try:
        shutil.copytree(folder, dest, dirs_exist_ok=True)
    except BaseException:
        shutil.rmtree(dest)
        raise
    return dest


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('name', nargs='?')
    parser.add_argument('--platform', choices=PLATFORMS, default='codex')
    parser.add_argument('--scope', choices=['workspace', 'user'], default='workspace')
    parser.add_argument('--workspace', type=Path, default=Path.cwd())
    parser.add_argument('--allow-preview', action='store_true')
    parser.add_argument('--destination', type=Path, help='explicit skills directory (overrides scope)')
    parser.add_argument('--list', action='store_true')
    args = parser.parse_args()
    if args.list:
        for s in json.loads((ROOT/'catalog.json').read_text(encoding='utf-8'))['skills']:
            print(s['name'], '(preview)' if s.get('review_status') else '')
        return
    if not args.name:
        parser.error('provide a skill name or --list')
    try:
        print(install(args.name, args.platform, args.scope, workspace=args.workspace,
                      allow_preview=args.allow_preview, destination=args.destination))
    except (ValueError, OSError) as exc:
        parser.exit(1, f'Install refused: {exc}\n')


if __name__ == '__main__':
    main()
