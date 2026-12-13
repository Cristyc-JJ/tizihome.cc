import urllib.request
import urllib.error
import ssl
import json
import re

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
}

BRANDS = [
    {"id": 1, "slug": "bianyuanjiedian", "name": "边缘节点", "featured": True, "url": "https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9"},
    {"id": 2, "slug": "jilianyun", "name": "极连云", "featured": False, "url": "https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5"},
    {"id": 3, "slug": "guangnianti", "name": "光年梯", "featured": False, "url": "https://gnt001.gntvipaff.cc/#/?code=5bgItxnH"},
    {"id": 4, "slug": "sujie", "name": "速界", "featured": False, "url": "https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY"},
    {"id": 5, "slug": "kuaili", "name": "快狸", "featured": False, "url": "https://yj2081.kuailiaff.com/#/register?code=531W9eSU"},
    {"id": 6, "slug": "kexinyun", "name": "可信云", "featured": False, "url": "https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx"},
    {"id": 7, "slug": "yunjiexian", "name": "云界线", "featured": False, "url": "https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT"},
    {"id": 8, "slug": "dalaoyun", "name": "大佬云", "featured": False, "url": "https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf"},
    {"id": 9, "slug": "huanqiuti", "name": "环球梯", "featured": False, "url": "https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF"},
    {"id": 10, "slug": "shandianshu", "name": "闪电鼠", "featured": False, "url": "https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9"},
    {"id": 11, "slug": "liulianyun", "name": "榴莲云", "featured": False, "url": "http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v"},
    {"id": 12, "slug": "shenxingjiasu", "name": "神行加速", "featured": False, "url": "https://fugui0077.shenxingaff.com/#/?code=5L345JjO"},
]

out = []
for b in BRANDS:
    rec = dict(b)
    req = urllib.request.Request(b["url"], headers=HEADERS)
    try:
        with urllib.request.urlopen(req, timeout=15, context=ctx) as resp:
            html = resp.read(200_000).decode("utf-8", errors="replace")
            title_m = re.search(r"<title[^>]*>(.*?)</title>", html, re.I | re.S)
            icons = re.findall(r'<link[^>]+rel=["\'](?:icon|shortcut icon|apple-touch-icon)["\'][^>]+href=["\']([^"\']+)["\']', html, re.I)
            rec["http_status"] = resp.status
            rec["final_url"] = resp.geturl()
            rec["title"] = " ".join(title_m.group(1).split()) if title_m else ""
            rec["icons"] = icons
            rec["html_len"] = len(html)
            rec["error"] = None
    except urllib.error.HTTPError as e:
        rec["http_status"] = e.code
        rec["final_url"] = b["url"]
        rec["error"] = f"HTTP {e.code}"
    except Exception as e:
        rec["http_status"] = 0
        rec["final_url"] = b["url"]
        rec["error"] = str(e)

    # For liulianyun, also test HTTPS availability
    if b["slug"] == "liulianyun":
        https_url = b["url"].replace("http://", "https://", 1)
        try:
            req2 = urllib.request.Request(https_url, headers=HEADERS)
            with urllib.request.urlopen(req2, timeout=10, context=ctx) as resp2:
                rec["https_check"] = {"ok": True, "status": resp2.status, "final_url": resp2.geturl()}
        except Exception as e2:
            rec["https_check"] = {"ok": False, "error": str(e2)}

    out.append(rec)
    print(f"[{b['id']:02d}] {b['name']}: status={rec.get('http_status')} title={rec.get('title','')!r} err={rec.get('error')}")

with open("research/_brands_raw.json", "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=2)
print("Saved research/_brands_raw.json")
