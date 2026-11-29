"""Turn messy text (emails, invoices, CVs, web pages) into clean JSON, on free LLM APIs.

Usage:  python extract.py --schema schemas/invoice.json invoice.txt
        cat email.txt | python extract.py --fields "name, company, phone, request"
        python extract.py --schema schemas/invoice.json --csv out.csv docs/*.txt   # batch
Env:    FREE_LLM_BASE_URL, FREE_LLM_API_KEY, FREE_LLM_MODEL

Validates the answer against the schema and retries once with the error if it does not match.
"""
import argparse
import csv
import json
import os
import re
import sys

from jsonschema import Draft202012Validator
from openai import OpenAI

client = OpenAI(
    base_url=os.environ.get("FREE_LLM_BASE_URL", "http://localhost:4000/v1"),
    api_key=os.environ.get("FREE_LLM_API_KEY", "missing-key"),
)
MODEL = os.environ.get("FREE_LLM_MODEL", "auto")


def schema_from_fields(fields: str) -> dict:
    names = [f.strip() for f in fields.split(",") if f.strip()]
    return {"type": "object", "properties": {n: {"type": ["string", "null"]} for n in names}, "required": names}


def first_json(text: str):
    text = re.sub(r"^```(?:json)?|```$", "", text.strip(), flags=re.M)
    m = re.search(r"[\[{].*[\]}]", text, re.S)
    return json.loads(m.group(0) if m else text)


def extract(text: str, schema: dict) -> dict:
    validator = Draft202012Validator(schema)
    messages = [
        {"role": "system", "content": "Extract data from the user's text as JSON matching this JSON Schema. "
         "Use null when a value is absent; never guess. Output JSON only.\n" + json.dumps(schema)},
        {"role": "user", "content": text[:30_000]},
    ]
    for attempt in range(2):
        r = client.chat.completions.create(model=MODEL, messages=messages, temperature=0)
        raw = r.choices[0].message.content or ""
        try:
            data = first_json(raw)
            errors = [e.message for e in validator.iter_errors(data)]
        except ValueError as e:
            data, errors = None, [f"not valid JSON: {e}"]
        if not errors:
            return data
        messages += [{"role": "assistant", "content": raw},
                     {"role": "user", "content": "Fix these problems and output the JSON again only: " + "; ".join(errors[:5])}]
    raise ValueError("; ".join(errors[:5]))


def main() -> None:
    ap = argparse.ArgumentParser()
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--schema", help="JSON Schema file")
    g.add_argument("--fields", help='quick mode: "name, email, amount"')
    ap.add_argument("--csv", help="batch: write one row per file to this CSV")
    ap.add_argument("files", nargs="*", help="text files (stdin if none)")
    args = ap.parse_args()

    schema = json.load(open(args.schema)) if args.schema else schema_from_fields(args.fields)
    inputs = [(f, open(f, encoding="utf-8", errors="replace").read()) for f in args.files] or [("stdin", sys.stdin.read())]

    rows = []
    for name, text in inputs:
        try:
            data = extract(text, schema)
        except Exception as e:
            print(f"{name}: failed ({e})", file=sys.stderr)
            continue
        if args.csv:
            rows.append({"file": name, **{k: json.dumps(v) if isinstance(v, (dict, list)) else v for k, v in data.items()}})
        else:
            print(json.dumps(data, indent=2, ensure_ascii=False))
    if args.csv and rows:
        with open(args.csv, "w", newline="", encoding="utf-8") as f:
            w = csv.DictWriter(f, fieldnames=list(dict.fromkeys(k for r in rows for k in r)))
            w.writeheader()
            w.writerows(rows)
        print(f"{len(rows)} rows → {args.csv}", file=sys.stderr)


if __name__ == "__main__":
    main()
