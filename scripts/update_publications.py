#!/usr/bin/env python3
"""
Fetch Romit Seth's publications from ORCID (primary) and OpenAlex
(secondary) and write publications-auto.json next to index.html.

The website merges this file with the hand-curated list in data.js:
manual entries always win, and auto entries are only ADDED when they
are genuinely new. This script never touches data.js.

Stdlib only — no pip installs needed. Run manually with:
    python3 scripts/update_publications.py
or let the weekly GitHub Action (.github/workflows/update-publications.yml)
run it automatically once the site is published on GitHub.

Google Scholar is deliberately NOT scraped: it has no official public
API and automated scraping is unreliable and against its terms. Keep
ORCID up to date instead (enable Crossref/DataCite auto-update in your
ORCID account settings) and new papers will flow through here.
"""

import html
import json
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ORCID_ID = "0000-0003-3472-1394"
OPENALEX_AUTHOR_ID = "A5036299046"
# Permanent address (institutional email may change with university)
CONTACT_EMAIL = "romitseth18@gmail.com"
USER_AGENT = f"romit-seth-website/1.0 (mailto:{CONTACT_EMAIL})"

# Only these work types are treated as publications. Conference posters,
# presentations, papers, theses and "other" records on ORCID are ignored.
ORCID_TYPES = {"journal-article", "book-chapter"}
OPENALEX_TYPES = {"article", "review", "book-chapter", "editorial"}

OUTPUT = Path(__file__).resolve().parent.parent / "publications-auto.json"


def fetch_json(url, headers=None):
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, **(headers or {})})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def strip_html(text):
    text = re.sub(r"<[^>]+>", "", text or "")
    return re.sub(r"\s+", " ", html.unescape(text)).strip()


def normalize_doi(raw):
    """Return a bare lowercase DOI (no doi.org prefix), or '' if none."""
    if not raw:
        return ""
    doi = str(raw).strip().lower()
    doi = re.sub(r"^https?://(dx\.)?doi\.org/", "", doi)
    doi = re.sub(r"^doi:\s*", "", doi)
    doi = doi.replace(" ", "")
    # ORCID sometimes appends junk like "10.1038/srep30412(2016)."
    doi = re.split(r"\(", doi)[0].rstrip(".,;")
    return doi if doi.startswith("10.") and "/" in doi else ""


def normalize_title(title):
    """Lowercase alphanumeric tokens, for duplicate detection."""
    text = strip_html(title).lower()
    # Drop correction suffixes like "(vol 148, pg 90, 2020)".
    text = re.sub(r"\(vol[^)]*\)", " ", text)
    return re.sub(r"[^a-z0-9]+", " ", text).strip()


def titles_match(a, b):
    """Exact normalized match, or near-duplicate (one title largely
    contained in the other — catches duplicate/correction records)."""
    na, nb = normalize_title(a), normalize_title(b)
    if not na or not nb:
        return False
    if na == nb:
        return True
    ta, tb = set(na.split()), set(nb.split())
    if min(len(ta), len(tb)) < 8:
        return False
    overlap = len(ta & tb)
    jaccard = overlap / len(ta | tb)
    containment = overlap / min(len(ta), len(tb))
    return jaccard >= 0.85 or containment >= 0.92


def format_authors(names):
    """['Seth, R.', 'Iorizzo, M.'] -> 'Seth, R., & Iorizzo, M.'"""
    names = [n for n in names if n]
    if not names:
        return ""
    if len(names) == 1:
        return names[0]
    return ", ".join(names[:-1]) + ", & " + names[-1]


def crossref_enrich(doi):
    """Authors/journal/year from Crossref. Fail-soft: returns {} on error."""
    if not doi:
        return {}
    url = "https://api.crossref.org/works/" + urllib.parse.quote(doi, safe="")
    try:
        msg = fetch_json(url).get("message", {})
    except Exception:
        return {}
    authors = []
    for a in msg.get("author", []):
        family = (a.get("family") or "").strip()
        given = (a.get("given") or "").strip()
        if not family:
            if a.get("name"):
                authors.append(a["name"].strip())
            continue
        initials = " ".join(p[0] + "." for p in re.split(r"[\s\-]+", given) if p)
        authors.append(f"{family}, {initials}" if initials else family)
    journal = ""
    containers = msg.get("container-title") or []
    if containers:
        journal = strip_html(containers[0])
        bits = [journal]
        if msg.get("volume"):
            bits.append(str(msg["volume"]))
        if msg.get("page"):
            bits.append(str(msg["page"]))
        journal = ", ".join(bits)
    year = None
    for key in ("published-print", "published-online", "published", "issued"):
        parts = ((msg.get(key) or {}).get("date-parts") or [[]])[0]
        if parts and isinstance(parts[0], int):
            year = parts[0]
            break
    return {"authors": format_authors(authors), "journal": journal, "year": year}


def fetch_orcid():
    url = f"https://pub.orcid.org/v3.0/{ORCID_ID}/works"
    data = fetch_json(url, headers={"Accept": "application/json"})
    entries = []
    for group in data.get("group", []):
        summaries = group.get("work-summary") or []
        # Prefer a summary of an accepted type with the most metadata.
        chosen = None
        for s in summaries:
            if s.get("type") in ORCID_TYPES:
                chosen = s
                break
        if chosen is None:
            continue
        title = strip_html(((chosen.get("title") or {}).get("title") or {}).get("value"))
        if not title:
            continue
        doi = ""
        for ext in ((chosen.get("external-ids") or {}).get("external-id") or []):
            if ext.get("external-id-type") == "doi":
                doi = normalize_doi(ext.get("external-id-value"))
                if doi:
                    break
        year_raw = ((chosen.get("publication-date") or {}).get("year") or {}).get("value")
        try:
            year = int(year_raw) if year_raw else None
        except (TypeError, ValueError):
            year = None
        journal = strip_html((chosen.get("journal-title") or {}).get("value"))
        entries.append({
            "authors": "", "year": year, "title": title, "journal": journal,
            "link": f"https://doi.org/{doi}" if doi else "",
            "featured": False, "doi": doi, "source": "orcid",
        })
    return entries


def fetch_openalex():
    params = urllib.parse.urlencode({
        "filter": f"authorships.author.id:{OPENALEX_AUTHOR_ID}",
        "per-page": "100",
        "select": "id,doi,title,publication_year,type,authorships,primary_location",
        "mailto": CONTACT_EMAIL,
    })
    data = fetch_json(f"https://api.openalex.org/works?{params}")
    if data.get("error"):
        raise RuntimeError(f"OpenAlex error: {data.get('error')}")
    entries = []
    for work in data.get("results", []):
        if work.get("type") not in OPENALEX_TYPES:
            continue
        title = strip_html(work.get("title"))
        if not title:
            continue
        doi = normalize_doi(work.get("doi"))
        authors = []
        for a in work.get("authorships", []):
            name = ((a.get("author") or {}).get("display_name") or "").strip()
            if not name:
                continue
            parts = name.split()
            if len(parts) >= 2:
                initials = " ".join(p[0] + "." for p in parts[:-1])
                authors.append(f"{parts[-1]}, {initials}")
            else:
                authors.append(name)
        source = ((work.get("primary_location") or {}).get("source") or {})
        journal = strip_html(source.get("display_name"))
        entries.append({
            "authors": format_authors(authors),
            "year": work.get("publication_year"),
            "title": title, "journal": journal,
            "link": f"https://doi.org/{doi}" if doi else "",
            "featured": False, "doi": doi, "source": "openalex",
        })
    return entries


def dedupe(entries):
    """Collapse duplicates. ORCID entries are passed first so they win,
    except that an earlier-dated record beats a later duplicate/correction
    record of the same paper (e.g. a 2023 correction notice for a 2020
    article)."""
    kept = []
    for entry in entries:
        dup_index = None
        for i, other in enumerate(kept):
            if entry["doi"] and other["doi"] and entry["doi"] == other["doi"]:
                dup_index = i
                break
            if titles_match(entry["title"], other["title"]):
                dup_index = i
                break
        if dup_index is None:
            kept.append(entry)
        else:
            existing = kept[dup_index]
            if (entry["year"] or 9999) < (existing["year"] or 9999):
                kept[dup_index] = entry
    return kept


def main():
    sources_used = []
    entries = []

    try:
        orcid_entries = fetch_orcid()
        entries.extend(orcid_entries)
        sources_used.append("orcid")
        print(f"ORCID: {len(orcid_entries)} journal-article/book-chapter works")
    except Exception as exc:  # fail-soft, OpenAlex may still work
        print(f"WARNING: ORCID fetch failed ({exc})", file=sys.stderr)

    try:
        openalex_entries = fetch_openalex()
        entries.extend(openalex_entries)
        sources_used.append("openalex")
        print(f"OpenAlex: {len(openalex_entries)} article/review/book-chapter/editorial works")
    except Exception as exc:  # fail-soft, ORCID is the primary source
        print(f"WARNING: OpenAlex fetch failed ({exc})", file=sys.stderr)

    if not entries:
        print("ERROR: no publications fetched from any source; "
              "leaving publications-auto.json untouched.", file=sys.stderr)
        return 1

    entries = dedupe(entries)

    # Enrich via Crossref where we have a DOI. Crossref author lists are
    # used when the source has none, and its journal/container name is
    # preferred (cleaner casing than some ORCID records, and the actual
    # book title for chapters). The source year is kept when present.
    for entry in entries:
        if entry["doi"]:
            extra = crossref_enrich(entry["doi"])
            if extra.get("authors") and not entry["authors"]:
                entry["authors"] = extra["authors"]
            if extra.get("journal"):
                entry["journal"] = extra["journal"]
            if extra.get("year") and not entry["year"]:
                entry["year"] = extra["year"]

    entries.sort(key=lambda e: (-(e["year"] or 0), e["title"].lower()))

    payload = {
        "generated_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "sources": sources_used,
        "orcid": ORCID_ID,
        "openalex_author": OPENALEX_AUTHOR_ID,
        "count": len(entries),
        "publications": entries,
    }

    # Only rewrite when the publication content actually changed, so the
    # weekly GitHub Action does not create empty commits.
    if OUTPUT.exists():
        try:
            old = json.loads(OUTPUT.read_text(encoding="utf-8"))
            old.pop("generated_at", None)
            new = {k: v for k, v in payload.items() if k != "generated_at"}
            if old == new:
                print(f"No changes: {len(entries)} publications, "
                      f"{OUTPUT.name} left as-is.")
                return 0
        except Exception:
            pass  # unreadable old file: overwrite below

    OUTPUT.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"Wrote {OUTPUT} with {len(entries)} publications "
          f"from {', '.join(sources_used)}.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
