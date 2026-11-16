#!/usr/bin/env python3
"""Usage: python risk_score.py sheet.csv [--min-posts N] [--prior N] [--out FILE.csv]"""

import argparse
import csv
import io
import math
import re
import sys
from collections import defaultdict

NON_PROBLEM = {"no problem", "download help/how to"}

SEVERITY = {
    "malware/virus scare": 3,
    "account/info theft": 3,
    "phishing/social engineering": 3,
    "scam/fake download page": 2,
    "corrupted/broken save": 1,
    "game errors/conflicts": 1,
}
MAX_SEVERITY = max(SEVERITY.values())

SOURCE_ALIASES = {
    "tsr": "The Sims Resource", "the sims resource": "The Sims Resource", "thesimsresource": "The Sims Resource",
    "mod the sims": "ModTheSims", "modthesims": "ModTheSims", "mts": "ModTheSims",
    "curseforge": "CurseForge", "patreon": "Patreon", "tumblr": "Tumblr", "pinterest": "Pinterest",
    "simfileshare": "SimFileShare", "sfs": "SimFileShare",
}
NOT_A_DOWNLOAD_SOURCE = {"google search", "youtube", "sims 4 studio", "better exceptions", "sims 4 tray importer"}


def read_rows(path):
    text = open(path, newline="", encoding="utf-8-sig").read().replace("\r\n", "\n").replace("\r", "\n")
    lines = text.split("\n")
    start = next((i for i, ln in enumerate(lines) if "title" in ln.lower() and "subreddit" in ln.lower()), None)
    if start is None:
        sys.exit("Couldn't find a header row with Title and Subreddit.")
    body = "\n".join(lines[start:])
    delim = "\t" if lines[start].count("\t") > lines[start].count(",") else ","
    reader = csv.reader(io.StringIO(body, newline=""), delimiter=delim)
    head = [h.strip().lower() for h in next(reader)]
    rows = []
    for r in reader:
        if len(r) > 1 and r[1].strip().startswith("r/"):
            rows.append({head[i]: r[i] for i in range(min(len(head), len(r)))})
    return rows


def tags_of(row):
    return [t.strip().lower() for t in (row.get("issue type") or "").split(",") if t.strip()]


def sources_of(row):
    note = (row.get("additional notes") or "").strip()
    if not note.lower().startswith("sources:"):
        return None
    out = []
    for part in note.split(":", 1)[1].split(","):
        name = re.sub(r"\(.*?\)", "", part).strip().rstrip(".")
        if not name or name.lower() == "not stated":
            continue
        name = SOURCE_ALIASES.get(name.lower(), name)
        if name.lower() in NOT_A_DOWNLOAD_SOURCE:
            continue
        if name not in out:
            out.append(name)
    return out


def post_severity(tags):
    return max((SEVERITY.get(t, 0) for t in tags), default=0)


def wilson(k, n, z=1.96):
    if n == 0:
        return 0.0, 1.0
    p = k / n
    d = 1 + z * z / n
    centre = (p + z * z / (2 * n)) / d
    half = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d
    return max(0.0, centre - half), min(1.0, centre + half)


def label(score, n, min_posts, low, high):
    if n < min_posts:
        return "Not enough data"
    if score < low:
        return "Lower reported risk"
    if score < high:
        return "Medium reported risk"
    return "Higher reported risk"


def main():
    p = argparse.ArgumentParser(description="Source risk scores from your coded sheet.")
    p.add_argument("csv")
    p.add_argument("--min-posts", type=int, default=10, help="fewest posts before a source gets a label (default 10)")
    p.add_argument("--prior", type=float, default=5, help="pull small samples toward the overall average (default 5)")
    p.add_argument("--low", type=float, default=20, help="scores below this are Lower (default 20)")
    p.add_argument("--high", type=float, default=40, help="scores at or above this are Higher (default 40)")
    p.add_argument("--out", help="output CSV (default: <input>_risk.csv)")
    a = p.parse_args()

    rows = read_rows(a.csv)
    stats = defaultdict(lambda: {"n": 0, "problems": 0, "sev": 0, "no_problem": 0})
    covered = 0
    problem_posts = 0
    problem_posts_with_sources = 0
    sev_total = 0
    n_total = 0

    for r in rows:
        tags = tags_of(r)
        sev = post_severity(tags)
        is_problem = sev > 0
        problem_posts += is_problem
        srcs = sources_of(r)
        if srcs is None:
            continue
        covered += 1
        problem_posts_with_sources += is_problem
        for s in srcs:
            st = stats[s]
            st["n"] += 1
            st["problems"] += is_problem
            st["sev"] += sev
            st["no_problem"] += 1 if "no problem" in tags else 0
            sev_total += sev
            n_total += 1

    if not stats:
        sys.exit("No Sources: notes found in the Additional Notes column.")

    overall = sev_total / (n_total * MAX_SEVERITY) if n_total else 0.0
    results = []
    for name, st in stats.items():
        n, k = st["n"], st["problems"]
        raw = st["sev"] / (n * MAX_SEVERITY)
        shrunk = (st["sev"] / MAX_SEVERITY + a.prior * overall) / (n + a.prior)
        lo, hi = wilson(k, n)
        score = round(100 * shrunk, 1)
        results.append({
            "Source": name,
            "Posts": n,
            "Problem posts": k,
            "No problem posts": st["no_problem"],
            "Reported problem rate %": round(100 * k / n, 1),
            "Rate 95% low %": round(100 * lo, 1),
            "Rate 95% high %": round(100 * hi, 1),
            "Severity-weighted score": score,
            "Label": label(score, n, a.min_posts, a.low, a.high),
        })
    results.sort(key=lambda x: (-x["Posts"], -x["Severity-weighted score"]))

    out = a.out or re.sub(r"\.(csv|tsv|txt)$", "", a.csv, flags=re.I) + "_risk.csv"
    with open(out, "w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=list(results[0].keys()))
        w.writeheader()
        w.writerows(results)

    print(f"Saved {out}")
    print(f"Posts read: {len(rows)}   with a Sources: note: {covered}   problem posts: {problem_posts}"
          f"   problem posts with Sources: {problem_posts_with_sources}")
    if problem_posts and problem_posts_with_sources / problem_posts < 0.8:
        print("WARNING: most problem posts have no Sources: note, so these scores understate risk. Fill those in first.")
    print()
    print(f"{'Source':<22}{'Posts':>6}{'Prob':>6}{'Rate%':>8}{'Range%':>14}{'Score':>8}  Label")
    for r in results:
        rng = f"{r['Rate 95% low %']:.0f}-{r['Rate 95% high %']:.0f}"
        print(f"{r['Source']:<22}{r['Posts']:>6}{r['Problem posts']:>6}{r['Reported problem rate %']:>8}{rng:>14}"
              f"{r['Severity-weighted score']:>8}  {r['Label']}")


if __name__ == "__main__":
    main()