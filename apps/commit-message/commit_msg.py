"""Write a commit message from the staged diff, on free LLM APIs.

Usage:  git add -p && python commit_msg.py           # prints a message
        python commit_msg.py --commit                 # commits with it (opens your editor to confirm)
        python commit_msg.py --install                # git hook: every `git commit` gets a draft
Env:    FREE_LLM_BASE_URL, FREE_LLM_API_KEY, FREE_LLM_MODEL (auto:fast is enough)
"""
import argparse
import os
import stat
import subprocess
import sys

from openai import OpenAI

MODEL = os.environ.get("FREE_LLM_MODEL", "auto:fast")
STYLE = os.environ.get("COMMIT_STYLE", "conventional")  # conventional | plain

HOOK = """#!/bin/sh
# Added by free-llm commit_msg.py: drafts a message when none was given.
case "$2" in message|merge|squash|commit) exit 0;; esac
python3 "{script}" --hook "$1" || true
"""


def staged_diff() -> str:
    return subprocess.run(["git", "diff", "--cached", "--no-color"], capture_output=True, text=True, check=True).stdout


def draft(diff: str) -> str:
    client = OpenAI(
        base_url=os.environ.get("FREE_LLM_BASE_URL", "http://localhost:4000/v1"),
        api_key=os.environ.get("FREE_LLM_API_KEY", "missing-key"),
    )
    rule = ("Conventional Commits: type(scope): subject, type in feat|fix|docs|refactor|test|chore|perf|build|ci."
            if STYLE == "conventional" else "A plain imperative subject line.")
    r = client.chat.completions.create(
        model=MODEL, temperature=0.2,
        messages=[
            {"role": "system", "content": "You write git commit messages. " + rule + " Subject at most 72 characters, "
             "imperative mood. Then a blank line and 1-4 short bullet lines on what changed and why, only if useful. "
             "Output the message only, no code fences."},
            {"role": "user", "content": diff[:40_000]},
        ],
    )
    return (r.choices[0].message.content or "").strip().strip("`").strip()


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--commit", action="store_true")
    ap.add_argument("--install", action="store_true")
    ap.add_argument("--hook", metavar="MSG_FILE", help=argparse.SUPPRESS)
    args = ap.parse_args()

    if args.install:
        git_dir = subprocess.run(["git", "rev-parse", "--git-dir"], capture_output=True, text=True, check=True).stdout.strip()
        path = os.path.join(git_dir, "hooks", "prepare-commit-msg")
        with open(path, "w") as f:
            f.write(HOOK.format(script=os.path.abspath(__file__)))
        os.chmod(path, os.stat(path).st_mode | stat.S_IEXEC)
        print(f"Installed {path}")
        return

    diff = staged_diff()
    if not diff.strip():
        sys.exit("Nothing staged. Run `git add` first.")
    msg = draft(diff)

    if args.hook:
        with open(args.hook, "r+", encoding="utf-8") as f:
            rest = f.read()
            f.seek(0)
            f.write(msg + "\n" + rest)
    elif args.commit:
        subprocess.run(["git", "commit", "-e", "-m", msg], check=False)
    else:
        print(msg)


if __name__ == "__main__":
    main()
