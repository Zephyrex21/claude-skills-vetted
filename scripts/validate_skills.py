#!/usr/bin/env python3
"""Validate catalog, skill manifests and exact ZIP contents without executing skills."""
import json
import hashlib
import re
import stat
import sys
from pathlib import Path, PurePosixPath
from zipfile import ZipFile

import yaml

ROOT = Path(__file__).resolve().parents[1]
ALLOWED = {'name', 'description', 'license', 'compatibility', 'metadata', 'allowed-tools'}
NAME = re.compile(r'[a-z0-9]+(?:-[a-z0-9]+)*\Z')
# Windows reserves device names even with an extension, e.g. AUX.md.
WINDOWS_DEVICE = re.compile(r'(?:CON|PRN|AUX|NUL|(?:COM|LPT)[1-9¹²³])', re.I | re.ASCII)
WINDOWS_INVALID = re.compile(r'[<>"|?*\x00-\x1f]')
MAX_TOTAL = 32 * 1024 * 1024
MAX_ENTRIES = 1000
SECRET = re.compile(rb'(?:gh[pousr]_[A-Za-z0-9]{36,}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----)')


class UniqueLoader(yaml.SafeLoader):
    pass


def unique_mapping(loader, node):
    result = {}
    for key_node, value_node in node.value:
        key = loader.construct_object(key_node)
        if key in result:
            raise ValueError(f'duplicate YAML key: {key}')
        result[key] = loader.construct_object(value_node)
    return result


UniqueLoader.add_constructor(yaml.resolver.BaseResolver.DEFAULT_MAPPING_TAG, unique_mapping)


def require(condition, message):
    if not condition:
        raise ValueError(message)


def read_manifest(file, name):
    text = file.read_text(encoding='utf-8')
    parts = re.match(r'\A---\s*\n(.*?)\n---\s*\n(.+)', text, re.S)
    require(parts, f'{name}: missing frontmatter or instructions')
    data = yaml.load(parts.group(1), Loader=UniqueLoader)
    require(isinstance(data, dict) and set(data) <= ALLOWED, f'{name}: invalid frontmatter fields')
    require(data.get('name') == name and NAME.fullmatch(name) and len(name) <= 64
            and 'claude' not in name.split('-'), f'{name}: invalid manifest name')
    desc = data.get('description')
    require(isinstance(desc, str) and 0 < len(desc.strip()) <= 1024, f'{name}: invalid description')
    require(parts.group(2).strip(), f'{name}: empty instructions')
    return data


def check_archive(zip_path, folder):
    expected = {}
    for path in folder.rglob('*'):
        require(not path.is_symlink(), f'{folder.name}: symlink {path.name}')
        if path.is_file():
            expected[path.relative_to(folder).as_posix()] = path
    with ZipFile(zip_path) as archive:
        infos = archive.infolist()
        require(len(infos) <= MAX_ENTRIES and sum(i.file_size for i in infos) <= MAX_TOTAL,
                f'{zip_path.name}: archive too large')
        seen = set()
        for info in infos:
            name = info.filename
            clean = name.rstrip('/')
            path = PurePosixPath(clean)
            require(clean and not path.is_absolute() and '\\' not in name and ':' not in name
                    and all(p not in ('', '.', '..') for p in clean.split('/')),
                    f'{zip_path.name}: unsafe archive path {name!r}')
            for part in path.parts:
                stem = part.partition('.')[0].rstrip(' ')
                require(not WINDOWS_DEVICE.fullmatch(stem) and not WINDOWS_INVALID.search(part)
                        and not part.endswith((' ', '.')),
                        f'{zip_path.name}: incompatible Windows path component {part!r}')
            require(not stat.S_ISLNK(info.external_attr >> 16) and not info.flag_bits & 1,
                    f'{zip_path.name}: symlink or encrypted entry')
            require(clean.casefold() not in seen, f'{zip_path.name}: duplicate/case-colliding entry {name}')
            seen.add(clean.casefold())
            if info.is_dir():
                require(any(p.startswith(clean + '/') for p in expected), f'{zip_path.name}: orphan directory {clean}')
                continue
            require(clean in expected, f'{zip_path.name}: unexpected file {name}')
            data = archive.read(info)
            require(data == expected.pop(clean).read_bytes(), f'{zip_path.name}: content mismatch {name}')
            require(not SECRET.search(data), f'{zip_path.name}: possible embedded private key/token in {name}')
        require(not expected, f'{zip_path.name}: missing files {sorted(expected)}')


def check_preview(skill, folder):
    if skill.get('review_status') is None:
        return
    require(skill['review_status'] == 'source-screened-preview',
            f'{folder.name}: unknown review status')
    rev = skill.get('source_revision', '')
    require(isinstance(rev, str) and re.fullmatch(r'[a-f0-9]{40}', rev),
            f'{folder.name}: invalid source revision')
    path = skill.get('source_path', '')
    source = skill.get('source_repo', '')
    require(isinstance(path, str) and path and not path.startswith('/')
            and all(p not in ('', '.', '..') for p in path.split('/')),
            f'{folder.name}: invalid source path')
    require(skill.get('source_url') == f'https://github.com/{source}/tree/{rev}/{path}',
            f'{folder.name}: source URL must pin the revision')
    require((folder/'SOURCE.md').is_file() and rev in (folder/'SOURCE.md').read_text(encoding='utf-8'),
            f'{folder.name}: missing provenance')
    require(isinstance(skill.get('review_note'), str) and bool(skill['review_note'].strip()),
            f'{folder.name}: missing review caveat')


def validate(root=ROOT):
    catalog = json.loads((root/'catalog.json').read_text(encoding='utf-8'))
    skills = catalog['skills']
    names = [s['name'] for s in skills]
    require(len(names) == len(set(names)) == catalog['skill_count'], 'catalog count or duplicate names')
    dirs = {p.name for p in (root/'skills').iterdir() if p.is_dir()}
    zips = {p.stem for p in (root/'downloads').glob('*.zip')}
    require(set(names) == dirs == zips, 'catalog, folders and downloads differ')
    readme = (root/'README.md').read_text(encoding='utf-8')
    require(set(re.findall(r'\[\x60([^\x60]+)\x60\]\(skills/[^)]+\)', readme)) == dirs, 'README skill list differs')
    require(f'skills-{len(names)}-' in readme, 'README skill badge differs')
    evidence_path = root/'evidence'/'codex-discovery.json'
    evidence = json.loads(evidence_path.read_text(encoding='utf-8')) if evidence_path.is_file() else {}
    for skill in skills:
        name = skill['name']
        folder = root/'skills'/name
        read_manifest(folder/'SKILL.md', name)
        require((folder/'LICENSE').is_file() and (folder/'LICENSE').stat().st_size, f'{name}: missing license')
        require(skill['license'] in {'MIT', 'Apache-2.0', 'CC-BY-NC-SA-4.0'}, f'{name}: unknown license')
        require(skill['compatibility'] in {'green','yellow','blue'}, f'{name}: invalid compatibility')
        require(skill['download'] == f'downloads/{name}.zip', f'{name}: invalid download')
        require(skill['source_url'].startswith('https://github.com/'), f'{name}: source URL')
        platforms = skill.get('platforms', {})
        require(set(platforms) == {'codex', 'antigravity'} and
                platforms['codex'] in {'format-validated', 'discovery-verified'} and
                platforms['antigravity'] == 'format-validated',
                f'{name}: unsupported platform status')
        if platforms['codex'] == 'discovery-verified':
            digest = hashlib.sha256((root/'downloads'/f'{name}.zip').read_bytes()).hexdigest()
            require(evidence.get('method') == 'Codex app-server skills/list; no model calls'
                    and bool(evidence.get('cli_version'))
                    and evidence.get('skills', {}).get(name) == digest,
                    f'{name}: stale or missing Codex discovery evidence')
        check_preview(skill, folder)
        check_archive(root/'downloads'/f'{name}.zip', folder)
    return len(names)


if __name__ == '__main__':
    try:
        print(f'Validated {validate()} skills: manifest, catalog, license and safe ZIP contents.')
    except (ValueError, KeyError, OSError, yaml.YAMLError) as exc:
        print(f'Validation failed: {exc}', file=sys.stderr)
        sys.exit(1)
