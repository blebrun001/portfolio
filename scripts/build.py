#!/usr/bin/env python3
"""Build a static GitHub Pages artifact with content-versioned asset URLs."""
from pathlib import Path
import hashlib, json, re, shutil
from urllib.parse import urlsplit
root = Path(__file__).resolve().parents[1]
out = root / '_site'
if out.exists(): shutil.rmtree(out)
out.mkdir()
for path in root.iterdir():
    if path.name.startswith('.') or path.name in {'_site', 'scripts', 'node_modules', 'tests'}: continue
    if path.is_dir(): shutil.copytree(path, out / path.name, ignore=shutil.ignore_patterns('.DS_Store'))
    elif path.suffix in {'.html', '.css', '.js', '.svg', '.gif'}: shutil.copy2(path, out / path.name)
(out / '.nojekyll').touch()
assets = {p.relative_to(out).as_posix(): hashlib.sha256(p.read_bytes()).hexdigest()[:12] for p in out.rglob('*') if p.is_file() and p.suffix.lower() in {'.webp','.png','.jpg','.jpeg','.gif','.svg'}}
def version(path): return path + '?v=' + assets[path] if path in assets else path
# Dynamic URLs are embedded in the emitted JavaScript and thus contribute to its hash.
p = out / 'bloom-data.js'
s = p.read_text()
s = re.sub(r'("(?:src|thumbnail)": ")(.*?)(")', lambda m: m[1]+version(m[2])+m[3], s)
p.write_text(s)
p = out / 'home.js'; s = p.read_text(); s = s.replace('`${frameDirectory}/buste_${String(i + 1).padStart(2, \'0\')}.webp`', 'versionFrame(`${frameDirectory}/buste_${String(i + 1).padStart(2, \'0\')}.webp`)'); s = s.replace("image.src = frameDirectory + '/buste_01.webp';", "image.src = versionFrame(frameDirectory + '/buste_01.webp');")
s = 'const frameVersions = '+json.dumps({k:v for k,v in assets.items() if k.startswith('images/')})+';\nconst versionFrame = path => frameVersions[path] ? path + "?v=" + frameVersions[path] : path;\n'+s
p.write_text(s)
# Fingerprint CSS references and then each final stylesheet and script.
for p in out.rglob('*.css'):
    s = p.read_text()
    def css_url(m):
        value=m[2]; target=(p.parent / value).resolve()
        try: key=target.relative_to(out).as_posix()
        except ValueError: return m[0]
        return m[1]+version(key).replace(key,value,1)+m[3] if key in assets else m[0]
    p.write_text(re.sub(r'(url\(["\']?)([^)"\']+)(["\']?\))',css_url,s))
for p in out.rglob('*'):
    if p.is_file() and p.suffix in {'.css','.js'}: assets[p.relative_to(out).as_posix()] = hashlib.sha256(p.read_bytes()).hexdigest()[:12]
for p in out.rglob('*.html'):
    s=p.read_text()
    def replace(m):
        value=m[2]; parsed=urlsplit(value)
        if parsed.scheme or value.startswith(('#','//','/')): return m[0]
        try: key=(p.parent / parsed.path).resolve().relative_to(out).as_posix()
        except ValueError: return m[0]
        if key not in assets: return m[0]
        return m[1]+parsed.path+'?v='+assets[key]+m[3]
    p.write_text(re.sub(r'((?:src|href|srcset)=["\'])([^"\']+)(["\'])',replace,s))
print('Built', out)
