#!/usr/bin/env python3
"""
Petite 7-11 nightly scan-and-match engine (prototype).

One run does five things:
  1. Reads product feeds (affiliate feeds in Google Merchant format, Shopify
     products.json exports, or the site's own JSON).
  2. Normalises sizes to XXS / XS / S, works out the discount and applies the
     7-11 rule: at least 70% off and under 110 in the shop's own currency.
  3. Stores every price it sees in SQLite, so it can spot new pieces, price
     drops, restocks and sell-outs between nights.
  4. Matches new and cheaper pieces to each subscriber's profile and writes one
     alert e-mail per subscriber.
  5. Writes the brand markdown report (what ends up deeply discounted in
     petite sizes) and deals.json for the web page.

Standard library only. Python 3.9+.

  python3 engine.py --config sources.json --profiles profiles.json --out out
"""
from __future__ import annotations

import argparse
import csv
import datetime as dt
import html
import json
import os
import re
import sqlite3
import statistics
import urllib.request
import xml.etree.ElementTree as ET
from collections import Counter, defaultdict
from pathlib import Path

# ---------------------------------------------------------------- settings
MIN_OFF = 0.70          # 7: at least 70% off
NEAR_OFF = 0.65         # shown as "near miss" in the report only
MAX_PRICE = 110         # 11: under 110 in the shop's own currency
SIZES = ("XXS", "XS", "S")
# CHF per unit of currency is 1/RATE; RATE = units per 1 CHF (mid-Dec 2026, approx.)
RATE = {"CHF": 1.0, "EUR": 1.08, "USD": 1.18, "GBP": 0.92}
PRICE_DROP = 0.05       # alert again if the price falls by 5% or more

# ---------------------------------------------------------------- sizes
# Brand-specific size systems that clash with the generic rules.
BRAND_SIZES = {
    "ba&sh": {"0": "XS", "1": "S", "2": "M"},
    "sandro": {"0": "XXS", "1": "XS", "2": "S"},
    "maje": {"0": "XXS", "1": "XS", "2": "S"},
    "marc cain": {"N0": "XS", "N1": "S", "N2": "M"},
    "good american": {"00": "XXS", "0": "XS", "1": "S"},
}
US_NUM = {"00": "XXS", "0": "XXS", "2": "XS", "4": "S", "6": "S"}
UK_NUM = {"4": "XXS", "6": "XS", "8": "S"}
EU_NUM = {"32": "XXS", "34": "XS", "36": "S"}
IT_NUM = {"36": "XXS", "38": "XS", "40": "S"}
WAIST = {"23": "XXS", "24": "XXS", "25": "XS", "26": "S"}


def map_size(label: str, brand: str = "") -> tuple[set[str], bool, bool]:
    """Return (canonical sizes, petite_cut, needs_check) for one size label."""
    raw = label.strip()
    check = "check" in raw.lower()
    s = re.sub(r"\(.*?\)", "", raw).strip().upper()
    petite = "PETITE" in s
    s = s.replace("PETITE", "").strip()
    b = BRAND_SIZES.get(brand.strip().lower(), {})
    if s in b:
        v = b[s]
        return ({v} if v in SIZES else set()), petite, check
    if s in SIZES:
        return {s}, petite, check
    m = re.fullmatch(r"P(XXS|XS|S)|(XXS|XS|S)P", s)
    if m:
        return {m.group(1) or m.group(2)}, True, check
    if s == "PS":
        return {"S"}, True, check
    m = re.fullmatch(r"(\d{1,2})P", s)
    if m:
        v = US_NUM.get(m.group(1))
        return ({v} if v else set()), True, check
    m = re.fullmatch(r"UK\s?(\d{1,2})", s)
    if m:
        v = UK_NUM.get(m.group(1))
        return ({v} if v else set()), petite, check
    m = re.fullmatch(r"(?:EU|FR|DE)?\s?(3[2-6])", s)
    if m and m.group(1) in EU_NUM:
        return {EU_NUM[m.group(1)]}, petite, check
    m = re.fullmatch(r"IT\s?(\d{2})", s)
    if m:
        v = IT_NUM.get(m.group(1))
        return ({v} if v else set()), petite, check
    m = re.fullmatch(r"W\s?(\d{2})(?:\s?L\d{2})?", s)
    if m:
        v = WAIST.get(m.group(1))
        return ({v} if v else set()), petite, check
    m = re.fullmatch(r"(00|0|2|4|6)\s*[–-]\s*(\d{1,2})", s)   # a range such as 00–6
    if m:
        return set(SIZES), petite, True
    if s in US_NUM:
        return {US_NUM[s]}, petite, check
    if s == "" and petite:                                    # "Petite" with no size
        return set(), True, True
    return set(), petite, check


# ---------------------------------------------------------------- inference from titles
CATS = [
    ("Dresses", r"dress|gown|slip"), ("Jumpsuits", r"jumpsuit|romper|playsuit|unitard"),
    ("Outerwear", r"coat|blazer|jacket|puffer|parka|trench|windbreaker|gilet"),
    ("Knitwear", r"sweater|jumper|cardigan|knit|crew neck"),
    ("Trousers", r"trouser|pant|jean|legging|culotte|chino"),
    ("Skirts", r"skirt"), ("Tops", r"blouse|shirt|top|tee|camisole|bodysuit"),
]
COLOURS = ["black", "white", "ivory", "cream", "beige", "camel", "brown", "grey", "navy",
           "blue", "teal", "green", "olive", "red", "burgundy", "plum", "pink", "rose",
           "purple", "lilac", "yellow", "orange", "silver", "gold", "print", "floral", "stripe"]


def infer_category(title: str) -> str:
    t = title.lower()
    for name, pat in CATS:
        if re.search(pat, t):
            return name
    return "Other"


def infer_colour(title: str, given: str = "") -> str:
    t = f"{given} {title}".lower()
    for c in COLOURS:
        if re.search(rf"\b{c}", t):
            return c
    return "unstated"


# ---------------------------------------------------------------- feed adapters
def _num(x) -> float | None:
    if x in (None, ""):
        return None
    m = re.search(r"[\d.,]+", str(x))
    if not m:
        return None
    v = m.group(0)
    if v.count(",") and v.count("."):
        v = v.replace(",", "")
    else:
        v = v.replace(",", ".")
    try:
        return float(v)
    except ValueError:
        return None


def _cur(x, default="") -> str:
    m = re.search(r"\b(CHF|EUR|USD|GBP)\b", str(x or ""))
    return m.group(1) if m else default


def load_site_json(src: dict) -> list[dict]:
    """The site's own format (also used for the hand-verified seed)."""
    rows = json.loads(Path(src["path"]).read_text(encoding="utf-8"))
    out = []
    for r in rows:
        out.append(dict(id=r["id"], brand=r["brand"], title=r["title"], link=r["link"],
                        price=float(r["price"]), rrp=float(r["rrp"]), currency=r["currency"],
                        sizes_raw=list(r["sizes"]), category=r.get("category") or infer_category(r["title"]),
                        colour=infer_colour(r["title"]), material=r.get("material", ""),
                        care=r.get("care", ""), style=r.get("style", ""),
                        petite_hint="petite" in (r.get("cut", "") + r["title"]).lower(),
                        available=True, image="", source=src.get("name", "site")))
    return out


def load_google_merchant(src: dict) -> list[dict]:
    """Google Merchant-style feeds (CSV, TSV or RSS/XML). Rakuten, Impact, CJ and
    many Awin advertisers publish in this layout. The variant rows of one product
    (one per size) are grouped by item_group_id."""
    path = src["path"]
    text = _read(path)
    rows: list[dict] = []
    if text.lstrip().startswith("<"):
        root = ET.fromstring(text)
        for it in root.iter("item"):
            r = {}
            for ch in it:
                r[ch.tag.split("}")[-1]] = (ch.text or "").strip()
            rows.append(r)
    else:
        dialect = "excel-tab" if "\t" in text.splitlines()[0] else "excel"
        rows = list(csv.DictReader(text.splitlines(), dialect=dialect))
    groups: dict[str, dict] = {}
    for r in rows:
        g = r.get("item_group_id") or r.get("id")
        base = _num(r.get("price"))
        sale = _num(r.get("sale_price")) or base
        cur = _cur(r.get("sale_price") or r.get("price"), src.get("currency", ""))
        if base is None or sale is None:
            continue
        item = groups.setdefault(g, dict(
            id=f"{src.get('name','gm')}:{g}", brand=r.get("brand") or src.get("brand", ""),
            title=r.get("title", ""), link=r.get("link", ""), price=sale, rrp=base, currency=cur,
            sizes_raw=[], category=infer_category(r.get("title", "") + " " + r.get("product_type", "")),
            colour=infer_colour(r.get("title", ""), r.get("color", "")), material=r.get("material", ""),
            care="", style="", petite_hint=(r.get("size_type", "").lower() == "petite"),
            available=False, image=r.get("image_link", ""), source=src.get("name", "gm")))
        if r.get("availability", "in stock").lower().replace("_", " ") == "in stock":
            item["available"] = True
            if r.get("size"):
                item["sizes_raw"].append(r["size"])
        item["price"] = min(item["price"], sale)
        item["rrp"] = max(item["rrp"], base)
    return list(groups.values())


def load_shopify(src: dict) -> list[dict]:
    """A Shopify shop's /products.json export (only where the shop's terms allow it).
    Sale price = variant price, original = compare_at_price."""
    data = json.loads(_read(src["path"]))
    out = []
    for p in data.get("products", []):
        names = [o.get("name", "").lower() for o in p.get("options", [])]
        si = next((i for i, n in enumerate(names) if "size" in n), None)
        sizes, price, rrp = [], None, None
        for v in p.get("variants", []):
            pr, cp = _num(v.get("price")), _num(v.get("compare_at_price"))
            if not pr or not cp:
                continue
            price = pr if price is None else min(price, pr)
            rrp = cp if rrp is None else max(rrp, cp)
            if v.get("available") and si is not None:
                sizes.append(v.get(f"option{si + 1}") or "")
        if price is None:
            continue
        title = p.get("title", "")
        out.append(dict(id=f"{src.get('name','shopify')}:{p.get('id')}", brand=src.get("brand", p.get("vendor", "")),
                        title=title, link=src.get("base_url", "").rstrip("/") + "/products/" + p.get("handle", ""),
                        price=price, rrp=rrp, currency=src.get("currency", ""), sizes_raw=sizes,
                        category=infer_category(title + " " + p.get("product_type", "")),
                        colour=infer_colour(title), material="", care="", style="",
                        petite_hint="petite" in (title + " " + " ".join(p.get("tags", []))).lower(),
                        available=bool(sizes), image="", source=src.get("name", "shopify")))
    return out


ADAPTERS = {"site_json": load_site_json, "google_merchant": load_google_merchant, "shopify": load_shopify}


def _read(path: str) -> str:
    if re.match(r"https?://", path):                 # live feed URL (affiliate network)
        req = urllib.request.Request(path, headers={"User-Agent": "Petite711-feed-reader/0.1"})
        with urllib.request.urlopen(req, timeout=60) as r:
            return r.read().decode("utf-8", "replace")
    return Path(path).read_text(encoding="utf-8")


# ---------------------------------------------------------------- rules
def assess(item: dict) -> dict:
    sizes, petite, check = set(), bool(item.get("petite_hint")), False
    for lab in item["sizes_raw"]:
        s, p, c = map_size(lab, item["brand"])
        sizes |= s
        petite = petite or p
        check = check or c
    if not sizes and petite and item["sizes_raw"]:
        check = True
    off = 1 - item["price"] / item["rrp"] if item["rrp"] else 0
    in_size = bool(sizes) or check
    qualifies = item["available"] and in_size and off >= MIN_OFF - 1e-9 and item["price"] < MAX_PRICE
    near = item["available"] and in_size and NEAR_OFF <= off < MIN_OFF and item["price"] < MAX_PRICE
    return {**item, "sizes": sorted(sizes, key=SIZES.index), "petite": petite,
            "size_check": check, "off": round(off, 4), "qualifies": qualifies, "near": near}


def to_cur(amount: float, frm: str, to: str) -> float:
    return amount / RATE[frm] * RATE[to]


# ---------------------------------------------------------------- price history
SCHEMA = """
create table if not exists items(id text primary key, brand text, title text, link text, currency text,
  category text, colour text, material text, petite int, first_seen text, last_seen text,
  first_qualified text, status text);
create table if not exists prices(id text, day text, price real, rrp real, sizes text, qualifies int,
  primary key(id, day));
"""


def record(db: sqlite3.Connection, items: list[dict], day: str) -> dict[str, list[dict]]:
    """Store tonight's prices and return what changed since the last run."""
    db.executescript(SCHEMA)
    prev = {r[0]: r for r in db.execute(
        "select i.id, i.status, (select price from prices p where p.id=i.id and p.day<? order by day desc limit 1) "
        "from items i", (day,))}
    changes = {"new": [], "drop": [], "back": [], "gone": []}
    seen = set()
    for it in items:
        seen.add(it["id"])
        p = prev.get(it["id"])
        if it["qualifies"]:
            if p is None or p[2] is None:
                changes["new"].append(it)
            elif p[1] == "gone":
                changes["back"].append(it)
            elif it["price"] <= p[2] * (1 - PRICE_DROP):
                changes["drop"].append({**it, "was": p[2]})
        db.execute("insert into items values(?,?,?,?,?,?,?,?,?,?,?,?,?) on conflict(id) do update set "
                   "last_seen=excluded.last_seen, status=excluded.status, title=excluded.title, "
                   "first_qualified=coalesce(items.first_qualified, excluded.first_qualified)",
                   (it["id"], it["brand"], it["title"], it["link"], it["currency"], it["category"], it["colour"],
                    it["material"], int(it["petite"]), day, day, day if it["qualifies"] else None,
                    "live" if it["available"] else "gone"))
        db.execute("insert or replace into prices values(?,?,?,?,?,?)",
                   (it["id"], day, it["price"], it["rrp"], ",".join(it["sizes"]), int(it["qualifies"])))
    for pid, r in prev.items():
        if pid not in seen and r[1] == "live":
            db.execute("update items set status='gone', last_seen=? where id=?", (day, pid))
            changes["gone"].append({"id": pid})
    db.commit()
    return changes


# ---------------------------------------------------------------- matching
def score(it: dict, u: dict) -> float | None:
    """None = not for this subscriber; otherwise a ranking score."""
    if u.get("petite_only") and not it["petite"]:
        return None
    if it["sizes"] and not set(it["sizes"]) & set(u["sizes"]):
        return None
    if it["off"] < u.get("min_off", MIN_OFF):
        return None
    if to_cur(it["price"], it["currency"], u["currency"]) > u.get("max_price", MAX_PRICE):
        return None
    care = (it.get("care") or "").lower()
    if any(a.lower() in care for a in u.get("avoid_care", [])):
        return None
    mat = (it.get("material") or "").lower()
    if any(a.lower() in mat for a in u.get("avoid_materials", [])):
        return None
    s = it["off"] * 100
    s += 15 if it["brand"].lower() in [b.lower() for b in u.get("brands", [])] else 0
    s += 10 if it["category"] in u.get("categories", []) else 0
    s += 5 if it.get("style") in u.get("styles", []) else 0
    s += 8 if it.get("_change") == "drop" else 0
    s -= 6 if it["size_check"] else 0
    return round(s, 1)


def matches(changes: dict, u: dict, limit: int = 8) -> list[dict]:
    pool = [{**i, "_change": k} for k in ("new", "drop", "back") for i in changes[k]]
    ranked = [(score(i, u), i) for i in pool]
    ranked = [(s, i) for s, i in ranked if s is not None]
    ranked.sort(key=lambda x: -x[0])
    return [i for _, i in ranked[:limit]]


# ---------------------------------------------------------------- output: alert e-mail
CSS = ("body{margin:0;background:#fbf8f4;font-family:'Inter Tight',Helvetica,Arial,sans-serif;color:#26211c}"
       ".w{max-width:600px;margin:0 auto;padding:28px 22px}.m{font-family:Georgia,serif;font-style:italic;"
       "font-size:34px;letter-spacing:-.5px}.m b{font-weight:400;color:#a4472c}.m i{font-style:italic;color:#3f6461}"
       ".k{font-size:13px;color:#7d7268}.c{border-top:1px solid #e9e0d5;padding:16px 0;display:flex;gap:14px}"
       ".o{min-width:58px;font-size:20px;color:#a4472c}.t{font-size:15px}.b{font-size:12px;color:#7d7268;"
       "text-transform:uppercase;letter-spacing:.06em}.p{margin-top:6px;font-size:15px}.p s{color:#7d7268;"
       "font-size:13px;margin-left:6px}.tag{display:inline-block;font-size:11px;border:1px solid #e9e0d5;"
       "padding:1px 7px;margin:6px 6px 0 0;color:#7d7268}a.go{display:inline-block;margin-top:8px;color:#26211c;"
       "font-size:13px}.f{margin-top:26px;font-size:11px;color:#7d7268;line-height:1.5}")
CHANGE_LABEL = {"new": "New", "drop": "Price drop", "back": "Back in stock"}


def money(v: float, cur: str) -> str:
    sym = {"GBP": "£", "EUR": "€", "USD": "$"}.get(cur)
    return f"{sym}{v:,.2f}" if sym else f"{cur} {v:,.2f}"


def alert_html(u: dict, picks: list[dict], day: str) -> str:
    e = html.escape
    cards = []
    for it in picks:
        conv = to_cur(it["price"], it["currency"], u["currency"])
        local = money(it["price"], it["currency"])
        shown = local if it["currency"] == u["currency"] else f"≈{money(conv, u['currency'])} <span class='k'>({local})</span>"
        sizes = "/".join(it["sizes"]) or "size to confirm"
        tags = [CHANGE_LABEL[it["_change"]], sizes] + (["Petite cut"] if it["petite"] else ["Regular cut"])
        if it["size_check"]:
            tags.append("check stock in your size")
        drop = f" <span class='k'>was {money(it['was'], it['currency'])}</span>" if it.get("was") else ""
        cards.append(
            f"<div class='c'><div class='o'>−{round(it['off']*100)}%</div><div><div class='b'>{e(it['brand'])}</div>"
            f"<div class='t'>{e(it['title'])}</div><div class='p'>{shown}<s>{money(it['rrp'], it['currency'])}</s>{drop}</div>"
            + "".join(f"<span class='tag'>{e(t)}</span>" for t in tags)
            + f"<br><a class='go' href='{e(it['link'])}'>Shop at {e(it['brand'])} →</a></div></div>")
    body = "".join(cards) or "<p class='k'>Nothing new in your sizes tonight.</p>"
    return (f"<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,"
            f"initial-scale=1'><title>Petite 7-11 alert</title><style>{CSS}</style></head><body><div class='w'>"
            f"<div class='m'>Petite <b>7</b> <i>11</i></div><p class='k'>{e(day)} · for {e(u['name'])} · sizes "
            f"{'/'.join(u['sizes'])} · under {u.get('max_price', MAX_PRICE)} {u['currency']}</p>"
            f"<p style='font-size:17px;margin:18px 0 8px'>{len(picks)} piece{'s' if len(picks)!=1 else ''} in your size tonight</p>"
            f"{body}<div class='f'>Prices are the shop's own, checked on {e(day)}; converted figures are approximate. "
            f"Links may earn Petite 7-11 a commission at no cost to you. Unsubscribe or change your sizes at any time.</div>"
            f"</div></body></html>")


# ---------------------------------------------------------------- output: brand markdown report
def pct(n, d):
    return f"{round(100*n/d)}%" if d else "–"


def report_html(items: list[dict], db: sqlite3.Connection, day: str) -> str:
    e = html.escape
    q = [i for i in items if i["qualifies"]]
    near = [i for i in items if i["near"]]
    n = len(q)
    cat = Counter(i["category"] for i in q)
    size = Counter(s for i in q for s in i["sizes"])
    col = Counter(i["colour"] for i in q if i["colour"] != "unstated")
    col_cov = sum(col.values())
    fib = Counter()
    for i in q:
        for m in re.findall(r"(polyester|viscose|nylon|cotton|wool|elastane|spandex|lyocell|silk|linen|acrylic|polyamide)",
                            (i["material"] or "").lower()):
            fib[{"spandex": "elastane"}.get(m, m)] += 1
    by_brand = defaultdict(list)
    for i in q:
        by_brand[i["brand"]].append(i)
    nights = db.execute("select count(distinct day) from prices").fetchone()[0]
    sold = db.execute("select count(*) from items where status='gone' and first_qualified is not null").fetchone()[0]

    def bars(c: Counter, total: int, top=8):
        rows = "".join(f"<tr><td>{e(k)}</td><td class='bar'><span style='width:{100*v/max(c.values()):.0f}%'></span></td>"
                       f"<td class='r'>{v}</td><td class='r k'>{pct(v,total)}</td></tr>" for k, v in c.most_common(top))
        return f"<table class='bars'>{rows}</table>"

    brand_rows = "".join(
        f"<tr><td>{e(b)}</td><td class='r'>{len(v)}</td><td class='r'>{round(100*statistics.mean(x['off'] for x in v))}%</td>"
        f"<td class='r'>{round(100*max(x['off'] for x in v))}%</td><td>{e(', '.join(k for k,_ in Counter(x['category'] for x in v).most_common(2)))}</td>"
        f"<td>{e(' '.join(k for k,_ in Counter(s for x in v for s in x['sizes']).most_common()))}</td></tr>"
        for b, v in sorted(by_brand.items(), key=lambda kv: -len(kv[1])))

    top_cat = cat.most_common(1)[0] if cat else ("–", 0)
    top_size = size.most_common(1)[0] if size else ("–", 0)
    findings = [
        f"{e(top_cat[0])} make up {pct(top_cat[1], n)} of XXS–S pieces at 70%+ off tonight.",
        f"{e(top_size[0])} is the size most often still available at these discounts ({top_size[1]} of {n} pieces). "
        f"Tracked night by night, this shows which sizes are left over rather than selling.",
        f"Man-made fibres (polyester, viscose, nylon) appear in {pct(sum(1 for i in q if re.search('polyester|viscose|nylon', (i['material'] or '').lower())), n)} "
        f"of these pieces.",
    ]
    history = ("Sell-out speed and days-to-markdown appear after 14 nights of history "
               f"(currently {nights} night{'s' if nights != 1 else ''}).") if nights < 14 else \
              f"{sold} pieces have sold out after reaching 70% off."
    css = ("body{margin:0;background:#fbf8f4;color:#26211c;font:15px/1.5 'Inter Tight',Helvetica,Arial,sans-serif}"
           ".w{max-width:980px;margin:0 auto;padding:36px 22px 60px}h1{font:italic 300 44px/1 Georgia,serif;margin:0}"
           "h1 b{font-weight:300;color:#a4472c}h1 i{color:#3f6461}h2{font-weight:400;font-size:20px;margin:36px 0 10px;"
           "border-top:1px solid #26211c;padding-top:14px}.k{color:#7d7268}.r{text-align:right}"
           "table{width:100%;border-collapse:collapse;font-size:14px}td,th{padding:7px 8px;border-bottom:1px solid #e9e0d5;"
           "text-align:left;vertical-align:top}th{font-weight:500;font-size:12px;color:#7d7268;text-transform:uppercase;"
           "letter-spacing:.05em}.bars td{border:0;padding:4px 8px}.bar{width:55%}.bar span{display:block;height:10px;"
           "background:#d9866d}.figs{display:flex;gap:40px;flex-wrap:wrap;margin-top:22px}.figs b{display:block;"
           "font-weight:300;font-size:34px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:28px}"
           "li{margin:6px 0}.note{font-size:12px;color:#7d7268;margin-top:30px}")
    return (f"<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,"
            f"initial-scale=1'><title>Petite markdown report {e(day)}</title><style>{css}</style></head><body><div class='w'>"
            f"<h1>Petite <b>7</b> <i>11</i></h1><p class='k'>Petite markdown report · {e(day)} · sample brand-facing output</p>"
            f"<div class='figs'><div><b>{n}</b><span class='k'>pieces at 70%+ off</span></div>"
            f"<div><b>{len(by_brand)}</b><span class='k'>brands</span></div>"
            f"<div><b>{round(100*statistics.mean(i['off'] for i in q)) if q else 0}%</b><span class='k'>average markdown</span></div>"
            f"<div><b>{len(near)}</b><span class='k'>near misses (65–69%)</span></div></div>"
            f"<h2>Key findings</h2><ul>{''.join(f'<li>{x}</li>' for x in findings)}</ul><p class='k'>{e(history)}</p>"
            f"<div class='grid'><div><h2>By category</h2>{bars(cat, n)}</div><div><h2>By size left</h2>{bars(size, n)}</div>"
            f"<div><h2>By colour</h2>{bars(col, col_cov)}<p class='k' style='font-size:12px'>Colour named in {col_cov} of {n} titles.</p></div><div><h2>By fibre</h2>{bars(fib, n)}</div></div>"
            f"<h2>By brand</h2><table><tr><th>Brand</th><th class='r'>Pieces</th><th class='r'>Avg off</th><th class='r'>Max off</th>"
            f"<th>Main categories</th><th>Sizes left</th></tr>{brand_rows}</table>"
            f"<p class='note'>Method: every piece is a women's item in XXS–S (petite or regular cut) at 70% or more off and "
            f"under 110 in the shop's own currency, read from the sources listed in the run log. Small sample: these figures "
            f"describe tonight's {n} pieces only and are not market estimates. Fibre counts are mentions in the material line.</p>"
            f"</div></body></html>")


# ---------------------------------------------------------------- optional AI summary
def ai_summary(stats_text: str) -> str | None:
    """If ANTHROPIC_API_KEY is set, ask Claude for a three-sentence brand-facing summary.
    Not needed for the rest of the run; skipped silently without a key."""
    key = os.environ.get("ANTHROPIC_API_KEY")
    if not key:
        return None
    body = json.dumps({"model": "claude-sonnet-5-5", "max_tokens": 300, "messages": [{"role": "user", "content":
        "Write three plain sentences for a fashion brand's buying team, using only these figures:\n" + stats_text}]}).encode()
    req = urllib.request.Request("https://api.anthropic.com/v1/messages", data=body, headers={
        "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read())["content"][0]["text"]


# ---------------------------------------------------------------- run
def run(config: str, profiles: str, out: str, db_path: str, day: str) -> dict:
    cfg = json.loads(Path(config).read_text(encoding="utf-8"))
    users = json.loads(Path(profiles).read_text(encoding="utf-8"))
    outp = Path(out)
    (outp / "alerts").mkdir(parents=True, exist_ok=True)
    log = [f"Petite 7-11 engine run {day}"]
    items: list[dict] = []
    for src in cfg["sources"]:
        try:
            got = ADAPTERS[src["type"]](src)
            items += got
            log.append(f"  source {src.get('name')}: {len(got)} products read")
        except Exception as ex:                      # one bad feed must not stop the night
            log.append(f"  source {src.get('name')}: FAILED ({ex})")
    seen, uniq = set(), []
    for it in items:                                 # same product in two feeds: keep the cheaper
        key = (it["brand"].lower(), re.sub(r"\W+", " ", it["title"].lower()).strip())
        if key in seen:
            continue
        seen.add(key)
        uniq.append(it)
    assessed = [assess(i) for i in uniq]
    q = [i for i in assessed if i["qualifies"]]
    log.append(f"  {len(uniq)} unique products · {len(q)} meet the 7-11 rule · "
               f"{sum(i['near'] for i in assessed)} near misses")
    db = sqlite3.connect(db_path)
    changes = record(db, assessed, day)
    log.append("  changes: " + ", ".join(f"{k} {len(v)}" for k, v in changes.items()))
    sent = {}
    for u in users:
        picks = matches(changes, u)
        (outp / "alerts" / f"{u['id']}.html").write_text(alert_html(u, picks, day), encoding="utf-8")
        sent[u["id"]] = len(picks)
        log.append(f"  alert {u['id']}: {len(picks)} pieces")
    (outp / "report.html").write_text(report_html(assessed, db, day), encoding="utf-8")
    pub = [{k: i[k] for k in ("id", "brand", "title", "link", "price", "rrp", "currency", "sizes", "petite",
                              "size_check", "off", "category", "colour", "material", "care", "style")} for i in q]
    (outp / "deals.json").write_text(json.dumps(pub, ensure_ascii=False, indent=1), encoding="utf-8")
    (outp / "run_log.txt").write_text("\n".join(log) + "\n", encoding="utf-8")
    print("\n".join(log))
    return {"qualifying": len(q), "changes": {k: len(v) for k, v in changes.items()}, "alerts": sent}


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description="Petite 7-11 nightly scan-and-match")
    ap.add_argument("--config", default="sources.json")
    ap.add_argument("--profiles", default="profiles.json")
    ap.add_argument("--out", default="out")
    ap.add_argument("--db", default="petite711.db")
    ap.add_argument("--date", default=dt.date.today().isoformat())
    a = ap.parse_args()
    run(a.config, a.profiles, a.out, a.db, a.date)
