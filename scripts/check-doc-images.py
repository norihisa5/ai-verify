"""Keep public documentation screenshots independent of third-party image hosting."""
from html.parser import HTMLParser
from pathlib import Path
import re
import subprocess
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
ALLOWED = {".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
           ".webp": "image/webp", ".gif": "image/gif", ".svg": "image/svg+xml"}


class Images(HTMLParser):
    def __init__(self):
        super().__init__()
        self.items = []

    def handle_starttag(self, tag, attrs):
        if tag == "img":
            attrs = dict(attrs)
            self.items.append((attrs.get("src", ""), attrs.get("alt", "")))


def check():
    errors = []
    count = 0
    docs = sorted(ROOT.glob("*.md")) + sorted((ROOT / "docs").rglob("*.md"))
    for doc in docs:
        body = doc.read_text(encoding="utf-8")
        # Do not treat fenced example code as actual documentation imagery.
        body = re.sub(r"(?ms)^\s*(?:`{3,}|~{3,})[^\n]*\n.*?^\s*(?:`{3,}|~{3,})[^\n]*$", "", body)
        parser = Images()
        parser.feed(body)
        items = parser.items + [
            (m.group(2) or m.group(3), m.group(1))
            for m in re.finditer(r'!\[([^\]]*)\]\(\s*(?:<([^>]+)>|([^\s)]+))(?:\s+"[^"]*")?\s*\)', body)
        ]
        for src, alt in items:
            count += 1
            try:
                if not src or not alt.strip():
                    raise ValueError("missing image source or alt text")
                url = urlsplit(src)
                if url.scheme or url.netloc or url.path.startswith("/") or url.query or url.fragment:
                    raise ValueError("use a repository-relative image path (no remote image host)")
                path = (doc.parent / unquote(url.path)).resolve()
                if not path.is_relative_to(ROOT) or not path.is_file():
                    raise ValueError("image file missing or outside repository")
                mime = subprocess.check_output(
                    ["file", "--brief", "--mime-type", str(path)], text=True
                ).strip()
                if ALLOWED.get(path.suffix.lower()) != mime:
                    raise ValueError(f"unexpected or invalid image type: {mime}")
                # Detect common truncated images beyond their magic headers.
                data = path.read_bytes()
                if mime == "image/jpeg" and not data.endswith(b"\xff\xd9"):
                    raise ValueError("JPEG end marker missing")
                if mime == "image/png" and not data.endswith(b"IEND\xaeB`\x82"):
                    raise ValueError("PNG end marker missing")
            except (ValueError, OSError, subprocess.CalledProcessError) as exc:
                errors.append(f"{doc.relative_to(ROOT)}: {src}: {exc}")
    if errors:
        raise SystemExit("\n".join(errors))
    print(f"Checked {count} documentation image references across {len(docs)} Markdown files.")


if __name__ == "__main__":
    check()
