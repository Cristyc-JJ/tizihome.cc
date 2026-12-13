import urllib.request
import urllib.parse
import urllib.error
import ssl
import re
import json
import csv
import os
from html.parser import HTMLParser
from collections import deque

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
}

def fetch(url, timeout=15):
    req = urllib.request.Request(url, headers=HEADERS)
    try:
        with urllib.request.urlopen(req, timeout=timeout, context=ctx) as resp:
            status = resp.status
            final_url = resp.geturl()
            ctype = resp.headers.get("Content-Type", "")
            raw = resp.read(500_000)
            text = raw.decode("utf-8", errors="replace")
            return {"ok": True, "status": status, "final_url": final_url, "ctype": ctype, "text": text, "error": None}
    except urllib.error.HTTPError as e:
        return {"ok": False, "status": e.code, "final_url": url, "ctype": "", "text": "", "error": f"HTTP {e.code}"}
    except Exception as e:
        return {"ok": False, "status": 0, "final_url": url, "ctype": "", "text": "", "error": str(e)}

class PageParser(HTMLParser):
    def __init__(self, base_url):
        super().__init__()
        self.base_url = base_url
        self.base_domain = urllib.parse.urlparse(base_url).netloc
        self.title = ""
        self.in_title = False
        self.meta_desc = ""
        self.headings = {"h1": [], "h2": [], "h3": []}
        self.cur_h = None
        self.cur_h_text = []
        self.links = []
        self.cur_a_href = None
        self.cur_a_text = []
        self.nav_links = []
        self.in_nav = 0
        self.breadcrumbs = []
        self.in_breadcrumb = 0
        self.tables = 0
        self.in_script_style = 0

    def handle_starttag(self, tag, attrs):
        tag = tag.lower()
        d = dict(attrs)
        if tag in ("script", "style", "noscript"):
            self.in_script_style += 1
            return
        if self.in_script_style > 0:
            return
        if tag == "title":
            self.in_title = True
        elif tag == "meta":
            name = (d.get("name") or d.get("property") or "").lower()
            if name == "description":
                self.meta_desc = (d.get("content") or "").strip()
        elif tag in ("h1", "h2", "h3"):
            self.cur_h = tag
            self.cur_h_text = []
        elif tag == "nav":
            self.in_nav += 1
        elif tag == "table":
            self.tables += 1
        cls = (d.get("class") or "").lower()
        aria = (d.get("aria-label") or "").lower()
        if "breadcrumb" in cls or "breadcrumb" in aria:
            self.in_breadcrumb += 1
        if tag == "a" and d.get("href"):
            href = urllib.parse.urljoin(self.base_url, d["href"].strip())
            self.cur_a_href = href
            self.cur_a_text = []

    def handle_endtag(self, tag):
        tag = tag.lower()
        if tag in ("script", "style", "noscript"):
            self.in_script_style = max(0, self.in_script_style - 1)
            return
        if self.in_script_style > 0:
            return
        if tag == "title":
            self.in_title = False
        elif tag == self.cur_h:
            txt = " ".join("".join(self.cur_h_text).split())
            if txt:
                self.headings[self.cur_h].append(txt)
            self.cur_h = None
        elif tag == "nav":
            self.in_nav = max(0, self.in_nav - 1)
        elif tag == "a" and self.cur_a_href:
            txt = " ".join("".join(self.cur_a_text).split())
            parsed = urllib.parse.urlparse(self.cur_a_href)
            if parsed.scheme in ("http", "https") and parsed.netloc == self.base_domain:
                clean_url = parsed._replace(fragment="").geturl()
                self.links.append((clean_url, txt))
                if self.in_nav > 0 and txt:
                    self.nav_links.append((clean_url, txt))
                if self.in_breadcrumb > 0 and txt:
                    self.breadcrumbs.append(txt)
            self.cur_a_href = None
        if self.in_breadcrumb > 0 and tag in ("ol", "ul", "nav", "div"):
            self.in_breadcrumb = max(0, self.in_breadcrumb - 1)

    def handle_data(self, data):
        if self.in_script_style > 0:
            return
        if self.in_title:
            self.title += data
        if self.cur_h:
            self.cur_h_text.append(data)
        if self.cur_a_href:
            self.cur_a_text.append(data)

TARGETS = [
    {"name": "jichangn", "origin": "https://jichangn.com", "seed": "https://jichangn.com/airports/", "max_pages": 25},
    {"name": "jichangblog", "origin": "https://jichangblog.my", "seed": "https://jichangblog.my/airport/ranking/top/", "max_pages": 20},
    {"name": "clashlab", "origin": "https://clashlab.blog", "seed": "https://clashlab.blog/", "max_pages": 20},
    {"name": "fanqiangjichang", "origin": "https://fanqiangjichang.cc", "seed": "https://fanqiangjichang.cc/brands/", "max_pages": 25},
    {"name": "jichangssr", "origin": "https://jichangssr.vip", "seed": "https://jichangssr.vip/", "max_pages": 20},
]

results = {}

for t in TARGETS:
    print(f"=== Scanning {t['name']} ({t['origin']}) ===")
    site_res = {
        "origin": t["origin"],
        "seed": t["seed"],
        "robots": None,
        "sitemaps": [],
        "sitemap_urls": [],
        "pages": [],
        "failed": [],
        "nav_links": [],
    }
    # 1. robots.txt
    rob = fetch(t["origin"] + "/robots.txt")
    site_res["robots"] = {"status": rob["status"], "ok": rob["ok"], "error": rob["error"], "text": rob["text"][:2000] if rob["ok"] else ""}
    sitemap_candidates = [t["origin"] + "/sitemap.xml", t["origin"] + "/sitemap_index.xml"]
    if rob["ok"]:
        for m in re.findall(r"(?i)^Sitemap:\s*(\S+)", rob["text"], re.M):
            if m not in sitemap_candidates:
                sitemap_candidates.insert(0, m)

    # 2. sitemaps
    for sm in sitemap_candidates[:4]:
        sm_res = fetch(sm)
        site_res["sitemaps"].append({"url": sm, "status": sm_res["status"], "ok": sm_res["ok"], "error": sm_res["error"]})
        if sm_res["ok"] and "<loc>" in sm_res["text"]:
            locs = re.findall(r"<loc>\s*(https?://[^<\s]+)\s*</loc>", sm_res["text"])
            # if sitemap index, fetch first child sitemap
            child_sitemaps = [u for u in locs if u.endswith(".xml")]
            if child_sitemaps:
                for csm in child_sitemaps[:3]:
                    csm_res = fetch(csm)
                    if csm_res["ok"]:
                        clocs = re.findall(r"<loc>\s*(https?://[^<\s]+)\s*</loc>", csm_res["text"])
                        site_res["sitemap_urls"].extend(clocs[:50])
            else:
                site_res["sitemap_urls"].extend(locs[:50])

    # 3. BFS crawl from seed + homepage + sitemap sample
    queue = deque([t["seed"], t["origin"] + "/"])
    for u in site_res["sitemap_urls"][:12]:
        queue.append(u)
    visited = set()

    while queue and len(site_res["pages"]) < t["max_pages"]:
        url = queue.popleft()
        if url in visited:
            continue
        if any(url.lower().endswith(ext) for ext in (".png", ".jpg", ".jpeg", ".webp", ".svg", ".css", ".js", ".xml", ".pdf", ".zip")):
            continue
        visited.add(url)
        res = fetch(url)
        if not res["ok"]:
            site_res["failed"].append({"url": url, "status": res["status"], "error": res["error"]})
            continue
        if "text/html" not in res["ctype"].lower() and "<html" not in res["text"][:500].lower():
            continue
        parser = PageParser(res["final_url"])
        try:
            parser.feed(res["text"])
        except Exception:
            pass
        page_info = {
            "url": res["final_url"],
            "status": res["status"],
            "title": " ".join(parser.title.split()),
            "meta_desc": parser.meta_desc,
            "h1": parser.headings["h1"][:5],
            "h2": parser.headings["h2"][:15],
            "h3": parser.headings["h3"][:15],
            "breadcrumbs": parser.breadcrumbs,
            "tables_count": parser.tables,
            "internal_links_count": len(parser.links),
            "sample_anchors": [a for _, a in parser.links[:25] if a],
        }
        site_res["pages"].append(page_info)
        if not site_res["nav_links"] and parser.nav_links:
            site_res["nav_links"] = parser.nav_links[:40]
        # prioritize category/nav/brand links
        for link_url, link_txt in parser.links:
            if link_url not in visited and len(visited) + len(queue) < 120:
                queue.append(link_url)

    results[t["name"]] = site_res
    print(f"  -> crawled {len(site_res['pages'])} pages, {len(site_res['failed'])} failed, {len(site_res['sitemap_urls'])} sitemap URLs sampled")

os.makedirs("research", exist_ok=True)
with open("research/_crawl_raw.json", "w", encoding="utf-8") as f:
    json.dump(results, f, ensure_ascii=False, indent=2)
print("Saved research/_crawl_raw.json")
