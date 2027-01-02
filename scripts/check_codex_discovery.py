"""Offline Codex skill metadata listing; no prompts or upstream commands are executed."""
import argparse
import hashlib
import json
import os
import subprocess
import tempfile
from pathlib import Path

from install_skill import ROOT, install


def discover():
    catalog = json.loads((ROOT/'catalog.json').read_text(encoding='utf-8'))
    names = {s['name'] for s in catalog['skills']}
    version = subprocess.check_output(['codex', '--version'], text=True).strip()
    with tempfile.TemporaryDirectory() as temp:
        base = Path(temp)
        home, workspace = base/'home', base/'workspace'
        (home/'.codex').mkdir(parents=True)
        workspace.mkdir()
        for name in sorted(names):
            install(name, 'codex', workspace=workspace, allow_preview=True)
        env = {k: os.environ[k] for k in ('PATH', 'SYSTEMROOT', 'WINDIR') if k in os.environ}
        env.update(HOME=str(home), USERPROFILE=str(home), CODEX_HOME=str(home/'.codex'))
        messages = [
            {'id': 1, 'method': 'initialize', 'params': {'clientInfo': {'name': 'skillvault-test', 'version': '2.1.0'}}},
            {'method': 'initialized'},
            {'id': 2, 'method': 'skills/list', 'params': {'cwds': [str(workspace)], 'forceReload': True}},
        ]
        proc = subprocess.Popen(['codex', 'app-server'], cwd=workspace, env=env,
                                stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                                stderr=subprocess.DEVNULL, text=True)
        # Keep stdin open while awaiting the response; a small reader thread handles timeout cross-platform.
        import queue
        import threading
        responses = queue.Queue()
        def read():
            for line in proc.stdout:
                responses.put(json.loads(line))
            responses.put(None)
        threading.Thread(target=read, daemon=True).start()
        try:
            for msg in messages:
                proc.stdin.write(json.dumps(msg)+'\n')
                proc.stdin.flush()
            while True:
                response = responses.get(timeout=30)
                if response is None:
                    raise RuntimeError('Codex exited before discovery')
                if response.get('id') == 2:
                    break
            data = response['result']['data'][0]
            expected = {str(workspace/'.agents'/'skills'/name/'SKILL.md'): name for name in names}
            found = {expected[s['path']] for s in data['skills']
                     if s['path'] in expected and s['enabled'] and s['name'] == expected[s['path']]}
            if data['errors'] or found != names:
                raise RuntimeError(f'Discovery failed; missing {sorted(names-found)}, errors: {data["errors"]}')
        finally:
            proc.terminate()
            proc.wait(timeout=10)
    return {'method': 'Codex app-server skills/list; no model calls', 'cli_version': version,
            'scope': 'workspace', 'system': __import__('platform').system(), 'skills': {
                n: hashlib.sha256((ROOT/'downloads'/f'{n}.zip').read_bytes()).hexdigest() for n in sorted(found)}}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', type=Path)
    args = parser.parse_args()
    result = discover()
    if args.output:
        args.output.write_text(json.dumps(result, indent=2)+'\n', encoding='utf-8')
    print(f"Discovered {len(result['skills'])} skills with {result['cli_version']} (no execution).")
