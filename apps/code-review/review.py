"""AI code review of a git diff on free LLM APIs.

Usage:  python review.py                 # staged + unstaged changes vs HEAD
        python review.py main            # current branch vs main
        git diff | python review.py -    # any diff on stdin
        python review.py main --fail-on high   # exit 1 if a high-severity finding (CI)
Env:    FREE_LLM_BASE_URL, FREE_LLM_API_KEY, FREE_LLM_MODEL (auto:coding recommended)
"""
import argparse
import json
import os
import re
import subprocess
import sys

from openai import OpenAI

client = OpenAI(
    base_url=os.environ.get("FREE_LLM_BASE_URL", "http://localhost:4000/v1"),
    api_key=os.environ.get("FREE_LLM_API_KEY", "missing-key"),
)
MODEL = os.environ.get("FREE_LLM_MODEL", "auto:coding")
MAX_DIFF_CHARS = 60_000
RANK = {"low": 1, "medium": 2, "high": 3}

SYSTEM = """You are a senior engineer reviewing a diff. Report only real problems:
bugs, security issues, data loss, race conditions, broken error handling, clear performance traps.
No style nits, no praise. Return JSON only:
{"summary": "one sentence", "findings": [{"file": "...", "line": 0, "severity": "high|medium|low",
"title": "...", "why": "...", "fix": "..."}]}
Use the new-file line numbers from the diff. Empty findings list if the diff is fine."""


def get_diff(target: str | None) -> str:
    if target == "-":
        return sys.stdin.read()
    cmd = ["git", "diff", f"{target}...HEAD"] if target else ["git", "diff", "HEAD"]
    return subprocess.run(cmd, capture_output=True, text=True, check=True).stdout


def parse_json(text: str) -> dict:
    m = re.search(r"\{.*\}", text, re.S)
    return json.loads(m.group(0)) if m else {"summary": text.strip(), "findings": []}


def main() -> None:
    ap = argparse.ArgumentParser(description="AI code review on free LLM APIs")
    ap.add_argument("target", nargs="?", help="base branch/commit, or - for stdin")
    ap.add_argument("--fail-on", choices=["low", "medium", "high"], help="exit 1 at this severity or above")
    ap.add_argument("--json", action="store_true", help="print raw JSON")
    args = ap.parse_args()

    diff = get_diff(args.target)
    if not diff.strip():
        print("No changes to review.")
        return
    if len(diff) > MAX_DIFF_CHARS:
        print(f"Diff is {len(diff)} chars, reviewing the first {MAX_DIFF_CHARS}.", file=sys.stderr)
        diff = diff[:MAX_DIFF_CHARS]

    r = client.chat.completions.create(
        model=MODEL, temperature=0.1,
        messages=[{"role": "system", "content": SYSTEM}, {"role": "user", "content": diff}],
    )
    report = parse_json(r.choices[0].message.content or "{}")
    findings = sorted(report.get("findings", []), key=lambda f: -RANK.get(f.get("severity"), 0))

    if args.json:
        print(json.dumps(report, indent=2))
    else:
        print(f"## Review\n\n{report.get('summary', '')}\n")
        icon = {"high": "🔴", "medium": "🟠", "low": "🟡"}
        for f in findings:
            print(f"{icon.get(f.get('severity'), '•')} **{f.get('title')}** — `{f.get('file')}:{f.get('line')}`")
            print(f"   {f.get('why')}\n   Fix: {f.get('fix')}\n")
        if not findings:
            print("✅ No problems found.")

    if args.fail_on and any(RANK.get(f.get("severity"), 0) >= RANK[args.fail_on] for f in findings):
        sys.exit(1)


if __name__ == "__main__":
    main()
