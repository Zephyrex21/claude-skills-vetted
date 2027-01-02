"""Report changes to pinned upstream skill directories; never download or execute them."""
import argparse
import json
import os
import re
from functools import lru_cache
from pathlib import Path
from urllib.parse import quote, urlencode
from urllib.request import Request, build_opener, HTTPRedirectHandler

ROOT = Path(__file__).resolve().parents[1]

@lru_cache(maxsize=None)
def directory(repo, path, ref=None):
    if not re.fullmatch(r'[\w.-]+/[\w.-]+', repo) or any(p in ('', '.', '..') for p in path.split('/')):
        raise ValueError('Invalid upstream path')
    url = 'https://api.github.com/repos/'+repo+'/contents/'+quote(path, safe='/')
    if ref:
        url += '?' + urlencode({'ref': ref})
    headers = {'Accept': 'application/vnd.github+json', 'User-Agent': 'SkillVault-upstream-monitor',
               'X-GitHub-Api-Version': '2022-11-28'}
    if os.getenv('GH_TOKEN'):
        headers['Authorization'] = 'Bearer '+os.environ['GH_TOKEN']
    # Only GitHub API URLs are constructed; no content-provided URLs are followed.
    class NoRedirect(HTTPRedirectHandler):
        def redirect_request(self, req, fp, code, msg, headers, newurl):
            return None
    with build_opener(NoRedirect).open(Request(url, headers=headers), timeout=20) as response:
        items = json.load(response)
    if not isinstance(items, list) or len(items) >= 1000:
        raise ValueError('Unverifiable directory listing')
    return sorted((i['name'], i['type'], i['sha']) for i in items)


def check(skills, lookup=directory):
    results = []
    for s in skills:
        name = s['name']
        if not s.get('source_revision') or not s.get('source_path'):
            results.append({'name': name, 'status': 'unpinned'})
            continue
        try:
            old = lookup(s['source_repo'], s['source_path'], s['source_revision'])
            new = lookup(s['source_repo'], s['source_path'])
            status = 'unchanged' if old == new else 'changed'
        except (OSError, ValueError, KeyError, TypeError):
            status = 'unavailable'
        results.append({'name': name, 'status': status, 'source': s['source_repo']})
    return results


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', type=Path, default=Path('upstream-report.json'))
    args = parser.parse_args()
    report = check(json.loads((ROOT/'catalog.json').read_text(encoding='utf-8'))['skills'])
    args.output.write_text(json.dumps(report, indent=2)+'\n', encoding='utf-8')
    counts = {status: sum(r['status'] == status for r in report)
              for status in ('unchanged', 'changed', 'unavailable', 'unpinned')}
    summary = ['## SkillVault upstream monitor', '', '| Status | Skills |', '|---|---:|']
    summary.extend(f'| {k} | {v} |' for k,v in counts.items())
    summary.extend(['', 'Changed or unavailable (manual review; no automatic updates):'])
    summary.extend(f"- {r['name']}: {r['status']}" for r in report if r['status'] in ('changed','unavailable'))
    text = '\n'.join(summary)+'\n'
    print(text)
    if os.getenv('GITHUB_STEP_SUMMARY'):
        with open(os.environ['GITHUB_STEP_SUMMARY'], 'a', encoding='utf-8') as f:
            f.write(text)
    # A failed scheduled run alerts maintainers to drift or incomplete checks.
    return int(bool(counts['changed'] or counts['unavailable']))


if __name__ == '__main__':
    raise SystemExit(main())
