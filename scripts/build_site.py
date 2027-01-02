"""Build a static site from the canonical catalog (no dependencies)."""
from pathlib import Path
import shutil

root = Path(__file__).resolve().parents[1]
target = root/'_site'
target.mkdir(exist_ok=True)
for path in (root/'site').iterdir():
    if path.is_file():
        shutil.copy2(path, target/path.name)
shutil.copy2(root/'catalog.json', target/'catalog.json')
(target/'.nojekyll').touch()
print('Built static catalog in _site/')
