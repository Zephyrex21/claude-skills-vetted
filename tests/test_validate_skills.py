import tempfile
import unittest
import zipfile
from pathlib import Path
from scripts.validate_skills import check_archive, read_manifest, validate, check_preview


class ValidatorTests(unittest.TestCase):
    def test_repository(self):
        self.assertGreater(validate(), 0)

    def test_preview_requires_pinned_source_and_provenance(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            rev = 'a' * 40
            skill = {'review_status': 'source-screened-preview', 'source_revision': rev,
                     'source_path': 'skills/example', 'source_repo': 'owner/repo',
                     'source_url': 'https://github.com/owner/repo/tree/' + rev + '/skills/example',
                     'review_note': 'Runtime review pending'}
            with self.assertRaisesRegex(ValueError, 'provenance'):
                check_preview(skill, folder)
            (folder/'SOURCE.md').write_text(rev)
            check_preview(skill, folder)
            skill['source_url'] = 'https://github.com/owner/repo/tree/main/skills/example'
            with self.assertRaisesRegex(ValueError, 'pin'):
                check_preview(skill, folder)

    def test_invalid_manifest(self):
        with tempfile.TemporaryDirectory() as tmp:
            p = Path(tmp)/'SKILL.md'
            for text in (
                '---\nname: wrong\ndescription: test\n---\nbody',
                '---\nname: good\nname: good\ndescription: test\n---\nbody',
                '---\nname: good\ndescription: test\nversion: 1\n---\nbody',
            ):
                p.write_text(text)
                with self.assertRaises(ValueError):
                    read_manifest(p, 'good')

    def test_windows_archive_names(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            folder = root/'sample'
            folder.mkdir()
            z = root/'sample.zip'
            # Keep nonportable filenames inside the ZIP so this runs on Windows too.
            for name in ('NUL.txt', 'docs/aux.md', 'Com1/examples.md', 'lpt².log',
                         'notes.', 'docs /a.md', 'a?.md'):
                with self.subTest(name=name):
                    with zipfile.ZipFile(z, 'w') as archive:
                        archive.writestr(name, 'example')
                    with self.assertRaisesRegex(ValueError, 'Windows'):
                        check_archive(z, folder)
            (folder/'console.md').write_text('example')
            with zipfile.ZipFile(z, 'w') as archive:
                archive.writestr('console.md', 'example')
            check_archive(z, folder)

    def test_archive_rejects_unsafe_or_mismatched(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            folder = root/'sample'
            folder.mkdir()
            (folder/'SKILL.md').write_text('good')
            z = root/'sample.zip'
            for entries in (
                [('SKILL.md', 'evil')],
                [('../escape', 'bad'), ('SKILL.md', 'good')],
                [('SKILL.md', 'good'), ('skill.md', 'good')],
                [('SKILL.md', 'good'), ('extra', 'bad')],
            ):
                with zipfile.ZipFile(z, 'w') as archive:
                    for name, value in entries:
                        archive.writestr(name, value)
                with self.assertRaises(ValueError):
                    check_archive(z, folder)
            with zipfile.ZipFile(z, 'w') as archive:
                archive.writestr('SKILL.md', 'good')
            check_archive(z, folder)


if __name__ == '__main__':
    unittest.main()
