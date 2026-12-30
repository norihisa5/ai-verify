"""Guard against retired Japan Pro purchase restrictions in current documentation.

Update this guard when the actual purchase terms change. Historical, date-stamped
release notes are intentionally excluded.
"""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
RETIRED = re.compile(
    r"(?<!no )(?<!without a )\b(?:a )?ChatGPT account is required"
    r"|Pro requires a ChatGPT account"
    r"|ChatGPTアカウント(?:が)?(?:必要|要)"
    r"|新規3アカウント限定|国内新規3アカウント"
    r"|limited to three new accounts",
    re.IGNORECASE,
)

def check():
    docs = sorted(ROOT.glob("*.md")) + sorted((ROOT / "docs").rglob("*.md"))
    current = [p for p in docs if p != ROOT / "docs" / "RECENT_UPDATES.md"]
    errors = []
    for doc in current:
        for lineno, line in enumerate(doc.read_text(encoding="utf-8").splitlines(), 1):
            if RETIRED.search(line):
                errors.append(f"{doc.relative_to(ROOT)}:{lineno}: retired Japan Pro restriction")
    if errors:
        raise SystemExit("\n".join(errors))
    print(f"Checked current Japan Pro purchase wording in {len(current)} Markdown files.")

if __name__ == "__main__":
    check()
