"""Build the catalog with content-addressed assets to avoid stale CDN/browser caches."""
from hashlib import sha256
from pathlib import Path
import shutil

root = Path(__file__).resolve().parents[1]
target = root / "_site"
if target.exists():
    shutil.rmtree(target)
target.mkdir()


def write_hashed(name, data):
    """Write immutable bytes under a content-derived filename."""
    path = Path(name)
    digest = sha256(data).hexdigest()[:12]
    output = f"{path.stem}.{digest}{path.suffix}"
    (target / output).write_bytes(data)
    return output


catalog = (root / "catalog.json").read_bytes()
(target / "catalog.json").write_bytes(catalog)
catalog_name = write_hashed("catalog.json", catalog)
html = (root / "site" / "index.html").read_text(encoding="utf-8")
for asset in ("theme.js", "styles.css", "app.js", "vault.js"):
    content = (root / "site" / asset).read_bytes()
    if asset == "app.js":
        content = content.replace(b"fetch('./catalog.json')", f"fetch('./{catalog_name}')".encode())
    filename = write_hashed(asset, content)
    html = html.replace(f'"{asset}"', f'"{filename}"')
(target / "index.html").write_text(html, encoding="utf-8")
(target / ".nojekyll").touch()
print("Built static catalog in _site/ with content-hashed assets.")
