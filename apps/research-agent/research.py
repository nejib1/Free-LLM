"""Web research agent on free LLM APIs: search, read the pages, answer with sources.

Usage:  python research.py "What changed in the EU AI Act in 2026?"
        python research.py --results 8 --out report.md "best free vector databases"
Env:    FREE_LLM_BASE_URL, FREE_LLM_API_KEY, FREE_LLM_MODEL (see ../README.md)

Search is DuckDuckGo (no key). Pages are fetched from your machine.
"""
import argparse
import concurrent.futures as cf
import os
import sys

import trafilatura
from ddgs import DDGS
from openai import OpenAI

client = OpenAI(
    base_url=os.environ.get("FREE_LLM_BASE_URL", "http://localhost:4000/v1"),
    api_key=os.environ.get("FREE_LLM_API_KEY", "missing-key"),
)
MODEL = os.environ.get("FREE_LLM_MODEL", "auto")
PAGE_CHARS = 6000


def ask(prompt: str, system: str, temperature: float = 0.2) -> str:
    r = client.chat.completions.create(
        model=MODEL, temperature=temperature,
        messages=[{"role": "system", "content": system}, {"role": "user", "content": prompt}],
    )
    return (r.choices[0].message.content or "").strip()


def plan_queries(question: str) -> list[str]:
    text = ask(f"Question: {question}\n\nWrite 3 short web search queries that together answer it. "
               "One per line, no numbering, no quotes.", "You plan web searches.")
    queries = [q.strip(" -•\t") for q in text.splitlines() if q.strip()]
    return [question] + queries[:3]


def fetch(url: str) -> str:
    html = trafilatura.fetch_url(url)
    return (trafilatura.extract(html, include_comments=False) or "")[:PAGE_CHARS] if html else ""


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("question")
    ap.add_argument("--results", type=int, default=6, help="pages to read (default 6)")
    ap.add_argument("--out", help="also write the report to this Markdown file")
    args = ap.parse_args()

    print("🔎 Planning searches…", file=sys.stderr)
    seen, hits = set(), []
    for q in plan_queries(args.question):
        try:
            results = DDGS().text(q, max_results=5)  # a fresh session per query is more reliable
        except Exception as e:  # one query failing must not stop the research
            print(f"   search skipped ({q!r}): {e}", file=sys.stderr)
            continue
        for r in results:
            if r["href"] not in seen:
                seen.add(r["href"])
                hits.append(r)
    if not hits:
        sys.exit("No search results. Try again in a minute or rephrase the question.")
    hits = hits[: args.results]

    print(f"📖 Reading {len(hits)} pages…", file=sys.stderr)
    with cf.ThreadPoolExecutor(6) as pool:
        pages = list(pool.map(lambda h: fetch(h["href"]), hits))

    sources = []
    for i, (h, text) in enumerate(zip(hits, pages), start=1):
        body = text or h.get("body", "")
        sources.append(f"[{i}] {h['title']} — {h['href']}\n{body}")

    print("✍️  Writing the answer…", file=sys.stderr)
    report = ask(
        f"Question: {args.question}\n\nSources:\n\n" + "\n\n---\n\n".join(sources),
        "You write precise research answers. Use only the sources. Cite them inline as [1], [2]. "
        "Say when sources disagree or when something is not covered. Do not write a source list: it is added for you.",
    )
    report += "\n\n**Sources**\n\n" + "\n".join(f"{i}. {h['title']} — {h['href']}" for i, h in enumerate(hits, start=1))
    print(report)
    if args.out:
        with open(args.out, "w", encoding="utf-8") as f:
            f.write(f"# {args.question}\n\n{report}\n")
        print(f"\nSaved to {args.out}", file=sys.stderr)


if __name__ == "__main__":
    main()
