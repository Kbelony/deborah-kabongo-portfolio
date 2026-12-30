#!/usr/bin/env python3
"""Add Instagram reels to the News section.

Usage (from the repository root): python3 scripts/add-reels.py CODE [CODE...]
CODE is the last part of https://www.instagram.com/reel/CODE/. Needs Pillow.
Reels already listed are skipped. Reads only the public link preview.
"""
import datetime, html, io, json, re, sys, urllib.request
from PIL import Image

PATH = "src/data/news.ts"
MARK = "export const news: NewsItem[] = "


def get(url, agent):
    req = urllib.request.Request(url, headers={"User-Agent": agent})
    return urllib.request.urlopen(req, timeout=20).read()


def date(item):
    return datetime.datetime.strptime(item["title"], "%B %d, %Y")


source = open(PATH, encoding="utf-8").read()
head, body = source.split(MARK)
items = json.loads(body.strip().rstrip(";"))
known = {i["slug"] for i in items}
new = []
for code in sys.argv[1:]:
    if code in known or not re.fullmatch(r"[A-Za-z0-9_-]+", code):
        continue
    url = f"https://www.instagram.com/reel/{code}/"
    page = get(url, "facebookexternalhit/1.1").decode("utf-8", "replace")
    meta = lambda name: html.unescape(re.search(f'property="og:{name}" content="([^"]*)"', page).group(1))
    found = re.search(r' (\S+) on ([A-Z][a-z]+ \d{1,2}, \d{4})(?:: "(.*)")?\.?\s*$', meta("description"), re.S)
    if found.group(1) != "debsdebs_k_k":
        print("skipped, not her reel:", code, found.group(1))
        continue
    image = Image.open(io.BytesIO(get(meta("image"), "Mozilla/5.0"))).convert("RGB")
    image.save(f"public/news/{code}.jpg", quality=80)
    new.append({"slug": code, "title": found.group(2), "image": f"/news/{code}.jpg",
                "excerpt": (found.group(3) or "").strip(), "url": url})
    print("added", code, found.group(2))
items = sorted(new + items, key=date, reverse=True)
open(PATH, "w", encoding="utf-8").write(head + MARK + json.dumps(items, ensure_ascii=False, indent=2) + ";\n")
