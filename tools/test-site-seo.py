"""Offline checks for GitHub Pages. Run with Python 3.9+ (stdlib only)."""

import json
import os
import re
import sys
from collections import defaultdict
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
from urllib.robotparser import RobotFileParser
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://buharev.site"
# GitHub Pages serves these from other repositories under the same domain.
EXTERNAL = {"/GOLOS/", "/kubo/", "/other/skill-tests/telegraph/",
            "/ascii-skeleton-loader/", "/perceptions/", "/skills_toolkit/", "/AURA-ToolKIT/", "/drosophila-summons-viewer/"}
PRIVATE = {"/404/", "/loading/", "/tests/", "/Fplus-dock-crm/"}
AGENTS = ("*", "Googlebot", "Bingbot", "YandexBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot")
SM = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
IMAGE = "{http://www.google.com/schemas/sitemap-image/1.1}"
VIDEO = "{http://www.google.com/schemas/sitemap-video/1.1}"
errors = defaultdict(list)
media = set()
robots = RobotFileParser()


def check(condition, page, message):
    if not condition and message not in errors[page]:
        errors[page].append(message)


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.head = False
        self.meta = defaultdict(list)
        self.capture = None
        self.feed(path.read_text(encoding="utf-8-sig"))
        self.close()

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "html":
            self.meta["lang"].append(a.get("lang") or "")
        elif tag == "head":
            self.head = True
        elif tag == "script" and a.get("type") == "application/ld+json":
            self.capture = "json"
            self.meta["json"].append("")
        elif self.head and tag == "title":
            self.capture = "title"
            self.meta["title"].append("")
        elif self.head and tag == "meta":
            name = (a.get("name") or a.get("property") or "").lower()
            self.meta[name].append((a.get("content") or "").strip())
        elif self.head and tag == "link" and a.get("rel") == "canonical":
            self.meta["canonical"].append(a.get("href"))

    def handle_data(self, data):
        if self.capture:
            self.meta[self.capture][-1] += data

    def handle_endtag(self, tag):
        if tag == "head":
            self.head = False
        if tag in ("script", "title"):
            self.capture = None


def pages():
    for folder, dirs, files in os.walk(ROOT):
        dirs[:] = [d for d in dirs if not d.startswith(".") and d not in {"node_modules", "tools"}]
        if "index.html" in files:
            path = Path(folder) / "index.html"
            yield "/" + path.relative_to(ROOT).as_posix().removesuffix("index.html"), path


def crawlable(url):
    blocked = [agent for agent in AGENTS if not robots.can_fetch(agent, url)]
    check(not blocked, "robots.txt", f"{url} blocked for {', '.join(blocked)}")


def asset(page, url):
    if not url or not url.startswith(SITE + "/"):
        check(False, page, f"invalid media URL {url!r}")
        return
    crawlable(url)
    address = unquote(urlsplit(url).path)
    if address.startswith(("/GOLOS/", "/kubo/", "/other/skill-tests/")):
        return
    path = (ROOT / address[1:]).resolve()
    if not (path.is_relative_to(ROOT) and path.is_file() and path.stat().st_size):
        check(False, page, f"missing or empty media {url}")
        return
    # Windows accepts case mismatches that will break on GitHub Pages.
    check(path.relative_to(ROOT).as_posix() == address[1:], page, f"check media path casing {url}")
    media.add(path)
    return path


def preview_size(path):
    """Read PNG or WebP dimensions without an imaging dependency."""
    with path.open("rb") as stream:
        data = stream.read(30)
    if len(data) < 30:
        return None
    if data[:8] == b"\x89PNG\r\n\x1a\n":
        return tuple(int.from_bytes(data[i:i+4], "big") for i in (16, 20))
    if data[8:12] != b"WEBP":
        return None
    if data[12:16] == b"VP8X":
        return tuple(1 + int.from_bytes(data[i:i+3], "little") for i in (24, 27))
    if data[12:16] == b"VP8 ":
        return tuple(int.from_bytes(data[i:i+2], "little") & 0x3FFF for i in (26, 28))
    if data[12:16] == b"VP8L":
        bits = int.from_bytes(data[21:25], "little")
        return 1 + (bits & 0x3FFF), 1 + ((bits >> 14) & 0x3FFF)


def structured(page, scripts, canonical):
    entities = []
    for script in scripts:
        try:
            data = json.loads(script)
        except ValueError as exc:
            check(False, page, f"invalid JSON-LD ({exc})")
            continue
        for document in data if isinstance(data, list) else [data]:
            if not isinstance(document, dict):
                check(False, page, "JSON-LD object expected")
                continue
            check(document.get("@context") in ("https://schema.org", "https://schema.org/"),
                  page, "invalid JSON-LD context")
            graph = document.get("@graph", [document])
            entities.extend(graph if isinstance(graph, list) else [graph])
    check(all(isinstance(e, dict) and e.get("@type") for e in entities), page, "missing JSON-LD type")
    check(any(isinstance(e, dict) and e.get("url") == canonical for e in entities),
          page, "no JSON-LD entity with canonical URL")


def metadata(page, path, target):
    meta = Page(path).meta
    check("sergeybukharev.github.io" not in json.dumps(meta).lower(), page, "old domain in metadata")
    directives = set(re.split(r"[,\s]+", " ".join(meta["robots"]).lower()))
    if page in PRIVATE:
        check(bool(directives & {"noindex", "none"}), page, "expected noindex")
        return
    for agent in AGENTS:
        directives.update(re.split(r"[,\s]+", " ".join(meta[agent.lower()]).lower()))
    check(not directives.intersection({"none", "noindex", "nofollow", "nosnippet"}), page, "restricted indexing")
    crawlable(SITE + page)
    canonical = SITE + target
    for key in ("canonical", "og:url"):
        check(meta[key] == [canonical], page, f"{key} should be {canonical}")
    for key in ("lang", "title", "description", "og:title", "og:type", "og:description",
                "og:image", "og:image:alt", "twitter:card", "twitter:image"):
        check(len(meta[key]) == 1 and meta[key][0].strip(), page, f"missing or duplicate {key}")
    for url in set(meta["og:image"] + meta["twitter:image"]):
        file = asset(page, url)
        if file and url in meta["og:image"]:
            size = preview_size(file)
            check(size and meta["og:image:width"] == [str(size[0])] and meta["og:image:height"] == [str(size[1])],
                  page, f"check og:image dimensions (file: {size})")
    structured(page, meta["json"], canonical)
    return meta


def sitemap(name, expected):
    try:
        root = ET.parse(ROOT / name).getroot()
    except (ET.ParseError, OSError) as exc:
        check(False, name, str(exc))
        return
    check(root.tag == SM + "urlset", name, "invalid urlset or namespace")
    for node in root.iter():
        check(node.tag.startswith((SM, IMAGE, VIDEO)), name, f"unexpected XML namespace in {node.tag}")
    urls = set()
    for entry in root:
        loc = entry.findtext(SM + "loc", "")
        check(entry.tag == SM + "url" and len(entry.findall(SM + "loc")) == 1, name, "invalid url entry")
        check(loc not in urls, name, f"duplicate {loc}")
        urls.add(loc)
        for image in entry.findall(IMAGE + "image"):
            check(len(image.findall(IMAGE + "loc")) == 1, loc, "expected one image:loc per image")
            asset(loc, image.findtext(IMAGE + "loc"))
        for video in entry.findall(VIDEO + "video"):
            asset(loc, video.findtext(VIDEO + "thumbnail_loc"))
            asset(loc, video.findtext(VIDEO + "content_loc"))
            for field in ("title", "description"):
                check(video.findtext(VIDEO + field, "").strip(), loc, f"missing video:{field}")
    for url in sorted(expected - urls):
        check(False, name, f"missing {url}")
    for url in sorted(urls - expected):
        check(False, name, f"unexpected {url}")
    print(f"{name}: {len(urls)} URLs, {len(root.findall('.//' + IMAGE + 'image'))} images, "
          f"{len(root.findall('.//' + VIDEO + 'video'))} videos")


def main():
    robots.parse((ROOT / "robots.txt").read_text(encoding="utf-8-sig").splitlines())
    check(SITE + "/sitemap.xml" in (robots.site_maps() or []), "robots.txt", "missing root sitemap")
    local = dict(pages())
    expected = {SITE + p for p in EXTERNAL}
    for url in expected:
        crawlable(url)
    seen = {}
    for page, path in sorted(local.items()):
        # /new/research/ has no root equivalent and remains self-canonical.
        short = page[4:] if page.startswith("/new/") else page
        target = short if short in local else page
        meta = metadata(page, path, target)
        if meta and target == page:
            expected.add(SITE + page)
            for field in ("title", "description"):
                for value in meta[field]:
                    first = seen.setdefault((field, value.strip()), page)
                    check(first == page, page, f"same {field} as {first}")
    sitemap("sitemap.xml", expected)
    guide = (ROOT / "llms.txt").read_text(encoding="utf-8")
    links = set(re.findall(r'\]\((https://buharev\.site/[^)]*)\)', guide))
    check("sergeybukharev.github.io" not in guide.lower(), "llms.txt", "old domain")
    for url in sorted(expected - links):
        check(False, "llms.txt", f"missing {url}")
    for url in sorted(links - expected):
        check(False, "llms.txt", f"noncanonical {url}")
    crawlable(SITE + "/llms.txt")
    if (ROOT / "new/sitemap.xml").exists():
        sitemap("new/sitemap.xml", {url for url in expected if url.startswith(SITE + "/new/")})
    print(f"{len(local)} local pages, {len(expected)} expected canonical URLs "
          f"({len(EXTERNAL)} separate projects), {len(media)} local media files")
    for page, issues in errors.items():
        print(f"{page}: " + ", ".join(issues), file=sys.stderr)
    print(f"SEO: {sum(map(len, errors.values()))} errors" if errors else "SEO: OK")
    return int(bool(errors))


if __name__ == "__main__":
    sys.exit(main())
