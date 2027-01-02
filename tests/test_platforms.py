import json
import tempfile
import unittest
from pathlib import Path
from scripts.install_skill import ROOT, PLATFORMS, install
from scripts.check_upstream import check


class Platforms(unittest.TestCase):
    def test_all_package_install_layouts(self):
        catalog = json.loads((ROOT/'catalog.json').read_text(encoding='utf-8'))
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            for platform in PLATFORMS:
                for scope in ('workspace', 'user'):
                    base = root / platform / scope
                    for s in catalog['skills']:
                        name = s['name']
                        dest = install(name, platform, scope, workspace=base, home=base,
                                       allow_preview=True)
                        self.assertEqual(dest, base / PLATFORMS[platform][scope=='workspace'] / name)
                        self.assertEqual((dest/'SKILL.md').read_bytes(),
                                         (ROOT/'skills'/name/'SKILL.md').read_bytes())

    def test_preview_and_overwrite_guards(self):
        with tempfile.TemporaryDirectory() as temp:
            base = Path(temp)
            with self.assertRaisesRegex(ValueError, 'Preview'):
                install('airflow-dag-patterns', 'codex', workspace=base)
            install('airflow-dag-patterns', 'codex', workspace=base, allow_preview=True)
            with self.assertRaises(FileExistsError):
                install('airflow-dag-patterns', 'codex', workspace=base, allow_preview=True)
            with self.assertRaisesRegex(ValueError, 'Unknown'):
                install('../bad', 'codex', workspace=base)

    def test_upstream_change_detection(self):
        s = {'name':'one','source_repo':'owner/repo','source_path':'skills/one','source_revision':'a'*40}
        self.assertEqual(check([s], lambda *args: [('a','file','same')])[0]['status'], 'unchanged')
        self.assertEqual(check([s], lambda *args: [('a','file',str(len(args)))])[0]['status'], 'changed')
        def failed(*args):
            raise OSError('offline')
        self.assertEqual(check([s], failed)[0]['status'], 'unavailable')
        self.assertEqual(check([{'name':'old'}])[0]['status'], 'unpinned')
