"""Daily news digest from your RSS feeds, written by a free LLM.

Usage:  python digest.py                         # feeds.txt, last 24 h, prints Markdown
        python digest.py --hours 48 --out digest.md --topic "AI and open source"
Env:    FREE_LLM_BASE_URL, FREE_LLM_API_KEY, FREE_LLM_MODEL
Cron:   0 7 * * * cd /path/news-digest && python digest.py --out "digests/$(date +\%F).md"

feeds.txt = one RSS/Atom URL per line (# for comments).
"""
import argparse
import calendar
import os
import re
import time

import feedparser
from openai import OpenAI

client = OpenAI(
    base_url=os.environ.get("FREE_LLM_BASE_URL", "http://localhost:4000/v1"),
    api_key=os.environ.get("FREE_LLM_API_KEY", "missing-key"),
)
MODEL = os.environ.get("FREE_LLM_MODEL", "auto")
MAX_ITEMS = 80


def recent_items(feeds: list[str], hours: int) -> list[dict]:
    since = time.time() - hours * 3600
    items, seen = [], set()
    for url in feeds:
        feed = feedparser.parse(url, agent="free-llm-news-digest/1.0")
        source = feed.feed.get("title", url)
        for e in feed.entries:
            t = e.get("published_parsed") or e.get("updated_parsed")
            ts = calendar.timegm(t) if t else time.time()
            if ts < since or e.get("link") in seen:
                continue
            seen.add(e.get("link"))
            summary = re.sub(r"<[^>]+>", " ", e.get("summary", ""))
            items.append({"source": source, "title": e.get("title", ""), "link": e.get("link", ""),
                          "summary": " ".join(summary.split())[:400], "ts": ts})
    return sorted(items, key=lambda i: -i["ts"])[:MAX_ITEMS]


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--feeds", default="feeds.txt")
    ap.add_argument("--hours", type=int, default=24)
    ap.add_argument("--topic", default="", help="what you care about, to rank and filter")
    ap.add_argument("--lang", default="English")
    ap.add_argument("--out")
    args = ap.parse_args()

    with open(args.feeds, encoding="utf-8") as f:
        feeds = [l.strip() for l in f if l.strip() and not l.startswith("#")]
    items = recent_items(feeds, args.hours)
    if not items:
        print("Nothing new.")
        return
    listing = "\n".join(f"- [{i['source']}] {i['title']} — {i['link']}\n  {i['summary']}" for i in items)
    focus = f"The reader cares most about: {args.topic}. Skip unrelated items." if args.topic else ""
    r = client.chat.completions.create(
        model=MODEL, temperature=0.3,
        messages=[
            {"role": "system", "content": f"You write a daily news digest in {args.lang}. Group related items into themes "
             "(## headings), most important first. Each item: one sentence on why it matters, then the link in Markdown. "
             "Merge duplicates from different sources. Start with a 3-bullet 'Top of the day'. Only use the given items. " + focus},
            {"role": "user", "content": listing},
        ],
    )
    digest = f"# Digest {time.strftime('%Y-%m-%d')}\n\n" + (r.choices[0].message.content or "").strip() + "\n"
    print(digest)
    if args.out:
        os.makedirs(os.path.dirname(args.out) or ".", exist_ok=True)
        with open(args.out, "w", encoding="utf-8") as f:
            f.write(digest)


if __name__ == "__main__":
    main()
