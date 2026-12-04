#!/usr/bin/env python3
"""Fetch a full Reddit thread — the post plus its nested comment tree with
scores — for free, no API key required.

Primary source is Arctic Shift (a free public Reddit archive): one HTTP request
returns the comment forest already expanded and deeply nested, every node
carrying score, author, flair, edited/deleted state and parent_id. Anonymous
reddit.com .json is blocked (403) in 2026, so we don't bother with it.

Two caveats the tool handles for you:
  * Arctic Shift is an archive, so a freshly posted thread's score / num_comments
    "ripen" for ~36h. For a thread younger than that (or one not yet archived),
    if Reddit OAuth creds are in the environment we switch to the official live
    API; otherwise we still return the archived tree but say scores may be stale.
  * Extremely large threads can exceed the archive's tree limit; the overflow
    comes back as "load more" stubs. We never silently claim completeness — the
    summary carries `complete` and `more_stubs`, and a note tells you to pull the
    rest live with PRAW if you hit it.

Stdlib only — runs anywhere Python 3 does, no pip install.

Usage:
  fetch_thread.py <reddit-url-or-postid> [--flat] [--out PATH] [--fresh]
  fetch_thread.py --selftest

  <reddit-url-or-postid>  full thread URL, redd.it/<id>, t3_<id>, or bare id
  --flat                  emit a flat list (depth,parent,author,score,body,...)
                          instead of the nested tree
  --out PATH              write JSON here (default: <id>.json; "-" = stdout)
  --fresh                 force the live official API (requires OAuth creds)
  --selftest              run the offline parser self-check and exit

OAuth reads: REDDIT_CLIENT_ID, REDDIT_CLIENT_SECRET, REDDIT_USERNAME,
REDDIT_PASSWORD (+ optional REDDIT_USER_AGENT). Register a "script" app at
https://www.reddit.com/prefs/apps. Note: the OAuth path grabs one page
(limit=500); deeper "load more" stubs aren't expanded — use PRAW's
replace_more(limit=None) if a giant thread needs every last reply live.
"""
import sys, os, re, json, time, base64, argparse
import urllib.request, urllib.parse, urllib.error

ARCTIC = "https://arctic-shift.photon-reddit.com/api"
UA = os.environ.get("REDDIT_USER_AGENT", "reddit-thread-skill/1.0")
RIPEN_HOURS = 36       # Arctic Shift score-settling window, per its docs
TREE_LIMIT = 25000     # Arctic Shift /comments/tree max; overflow -> 'more' stubs


class FetchError(Exception):
    """A clean, user-facing failure — printed without a traceback."""


def post_id(s):
    s = s.strip().lower()
    for pat in (r"/comments/([a-z0-9]+)", r"redd\.it/([a-z0-9]+)", r"^(?:t3_)?([a-z0-9]+)$"):
        m = re.search(pat, s)
        if m:
            return m.group(1)
    raise FetchError(f"can't parse a post id out of: {s!r}")


def _get(url, headers=None, data=None):
    """GET/POST returning parsed JSON, raising FetchError (never a traceback) on
    failure. Only the host — never the full URL or any token — appears in errors."""
    host = urllib.parse.urlsplit(url).netloc
    req = urllib.request.Request(url, data=data, headers={"User-Agent": UA, **(headers or {})})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        raise FetchError(f"HTTP {e.code} from {host}")
    except (urllib.error.URLError, TimeoutError) as e:
        raise FetchError(f"network error reaching {host}: {getattr(e, 'reason', e)}")
    except json.JSONDecodeError:
        raise FetchError(f"non-JSON response from {host} (endpoint may have changed or be down)")


def children_of(data):
    """Pull the reply-children list out of a comment, tolerating the shapes
    Arctic Shift / Reddit use (replies as a Listing dict, or empty string)."""
    rep = data.get("replies")
    if not isinstance(rep, dict):
        return []
    return rep.get("data", {}).get("children") or rep.get("children") or []


def walk(nodes, depth=0):
    """Yield (depth, comment_data) for every real comment. Skips 'more' stubs but
    always descends into replies, so a body-less deleted parent doesn't drop its
    surviving children."""
    for n in nodes:
        if not isinstance(n, dict) or n.get("kind") == "more":
            continue
        data = n.get("data", {})
        if data.get("body"):
            yield depth, data
        yield from walk(children_of(data), depth + 1)


def count_more(nodes):
    """Count comments hidden behind 'load more' stubs — the archive tree-limit
    overflow. Non-zero means the tree is NOT complete."""
    total = 0
    for n in nodes:
        if not isinstance(n, dict):
            continue
        if n.get("kind") == "more":
            total += len(n.get("data", {}).get("children", [])) or 1
            continue
        total += count_more(children_of(n.get("data", {})))
    return total


def arctic_tree(pid):
    d = _get(f"{ARCTIC}/comments/tree?link_id=t3_{pid}&limit={TREE_LIMIT}")
    top = d.get("data", d) if isinstance(d, dict) else d
    nodes = top.get("children", []) if isinstance(top, dict) else top
    if not isinstance(nodes, list):
        raise FetchError(f"unexpected Arctic Shift comments/tree response for {pid}")
    return nodes


def arctic_post(pid):
    d = _get(f"{ARCTIC}/posts/ids?ids={pid}")
    items = d.get("data", d) if isinstance(d, dict) else d
    return items[0] if isinstance(items, list) and items else {}


def oauth_thread(pid):
    """Live official-API path → (post_data, comment_forest), or None if creds are
    absent so the caller can fall back to the archive."""
    cid, sec = os.environ.get("REDDIT_CLIENT_ID"), os.environ.get("REDDIT_CLIENT_SECRET")
    usr, pw = os.environ.get("REDDIT_USERNAME"), os.environ.get("REDDIT_PASSWORD")
    if not all([cid, sec, usr, pw]):
        return None
    body = urllib.parse.urlencode({"grant_type": "password", "username": usr, "password": pw}).encode()
    basic = base64.b64encode(f"{cid}:{sec}".encode()).decode()
    tok = _get("https://www.reddit.com/api/v1/access_token", {"Authorization": "Basic " + basic}, body)
    access = tok.get("access_token")
    if not access:
        raise FetchError("Reddit OAuth failed — check REDDIT_CLIENT_ID/SECRET/USERNAME/PASSWORD")
    listing = _get(f"https://oauth.reddit.com/comments/{pid}?limit=500&raw_json=1",
                   {"Authorization": "bearer " + access})
    try:
        post = listing[0]["data"]["children"][0]["data"]
        comments = listing[1]["data"]["children"]
    except (KeyError, IndexError, TypeError):
        raise FetchError("unexpected Reddit listing shape from the oauth endpoint")
    return post, comments


def flatten(nodes):
    out = []
    for depth, c in walk(nodes):
        out.append({
            "depth": depth, "id": c.get("id"), "parent_id": c.get("parent_id"),
            "author": c.get("author"), "author_flair_text": c.get("author_flair_text"),
            "score": c.get("score"), "edited": c.get("edited"),
            "distinguished": c.get("distinguished"),
            "removed_by_category": c.get("removed_by_category"),
            "is_deleted": c.get("author") == "[deleted]" or c.get("body") in ("[deleted]", "[removed]"),
            "created_utc": c.get("created_utc"), "body": c.get("body"),
        })
    return out


POST_FIELDS = ("title", "author", "score", "upvote_ratio", "num_comments",
               "link_flair_text", "created_utc", "selftext", "permalink")


def _emit(pid, post, nodes, source, notes, flat, out):
    items = list(walk(nodes))
    more = count_more(nodes)
    if more:
        notes.append(f"{more} comment(s) collapsed behind 'load more' stubs — this thread exceeds the "
                     "archive tree limit. Pull the rest live via PRAW's replace_more(limit=None).")
    summary = {
        "comments": len(items),
        "max_depth": max((d for d, _ in items), default=0),
        "all_scored": all(isinstance(c.get("score"), int) for _, c in items) if items else True,
        "complete": more == 0,
        "more_stubs": more,
    }
    result = {
        "post_id": pid, "source": source, "summary": summary, "notes": notes,
        "post": {k: post.get(k) for k in POST_FIELDS},
        "comments": flatten(nodes) if flat else nodes,
    }
    dest = out or f"{pid}.json"
    if dest == "-":
        json.dump(result, sys.stdout, ensure_ascii=False, indent=2)
    else:
        with open(dest, "w", encoding="utf-8") as f:
            json.dump(result, f, ensure_ascii=False, indent=2)
    # human-readable line to stderr so `--out -` stays clean for piping
    print(f"[{source}] {summary['comments']} comments, depth {summary['max_depth']}, "
          f"all_scored={summary['all_scored']}, complete={summary['complete']} -> {dest}", file=sys.stderr)
    for n in notes:
        print("  ! " + n, file=sys.stderr)
    return result


def run(target, flat=False, out=None, force_fresh=False):
    pid = post_id(target)
    notes = []

    # --fresh means "live truth, now": go straight to the official API, creds required.
    if force_fresh:
        live = oauth_thread(pid)
        if live is None:
            raise FetchError("--fresh needs Reddit OAuth creds: set "
                             "REDDIT_CLIENT_ID/SECRET/USERNAME/PASSWORD (script app at reddit.com/prefs/apps)")
        post, nodes = live
        return _emit(pid, post, nodes, "oauth-live", notes, flat, out)

    # Default: archive first. If the archive errors, fall back to live when creds exist.
    try:
        nodes = arctic_tree(pid)
        post = arctic_post(pid)
    except FetchError:
        live = oauth_thread(pid)
        if live is None:
            raise
        post, nodes = live
        return _emit(pid, post, nodes, "oauth-live", notes, flat, out)

    source = "arctic-shift"
    created = post.get("created_utc")
    age_h = (time.time() - created) / 3600 if created else None
    is_fresh = age_h is not None and age_h < RIPEN_HOURS

    # Too fresh for ripe scores, or not yet in the archive → prefer live if we can.
    # A live fetch that fails must NOT sink a request we could still serve from the
    # archive: degrade with a note, and only hard-fail when there's no archive post.
    if is_fresh or not post:
        oauth_failed = False
        try:
            live = oauth_thread(pid)  # None when creds are absent
        except FetchError as e:
            if not post:
                raise FetchError(f"post {pid} not in the Arctic Shift archive yet and the live OAuth "
                                 f"fetch failed ({e}) — fix REDDIT_* creds, or retry later")
            notes.append(f"live OAuth fetch failed ({e}); using archive data — scores may be unripe.")
            live, oauth_failed = None, True
        if live is not None:
            post, nodes, source = live[0], live[1], "oauth-live"
        elif is_fresh and not oauth_failed:
            notes.append(f"thread is ~{age_h:.0f}h old (<{RIPEN_HOURS}h): Arctic Shift scores may be "
                         "unripe. Set REDDIT_CLIENT_ID/SECRET/USERNAME/PASSWORD for live scores.")

    if not post:
        raise FetchError(f"post {pid} not in the Arctic Shift archive yet and no OAuth creds for a live "
                         "fetch — set REDDIT_* env vars, or wait for the archive to ingest it")
    return _emit(pid, post, nodes, source, notes, flat, out)


def selftest():
    """Offline checks: depth tracking, 'more'-stub skipping in walk and counting
    in count_more, scores surviving flattening, a body-less deleted parent keeping
    its replies, and id parsing. No network."""
    fake = [{"kind": "t1", "data": {"id": "a", "parent_id": "t3_z", "body": "top", "score": 5, "replies":
            {"data": {"children": [
                {"kind": "t1", "data": {"id": "b", "parent_id": "t1_a", "body": "reply", "score": 2, "replies": ""}},
                {"kind": "more", "data": {"children": ["x", "y"]}},  # 2 hidden comments
            ]}}}}]
    items = list(walk(fake))
    assert [d for d, _ in items] == [0, 1], items
    assert [c["id"] for _, c in items] == ["a", "b"], items
    assert count_more(fake) == 2, count_more(fake)
    flat = flatten(fake)
    assert all(isinstance(r["score"], int) for r in flat), flat
    assert flat[1]["depth"] == 1 and flat[1]["parent_id"] == "t1_a", flat

    deleted = [{"kind": "t1", "data": {"id": "d", "body": "", "replies": {"data": {"children": [
        {"kind": "t1", "data": {"id": "e", "body": "survived", "score": 1, "replies": ""}}]}}}}]
    assert [c["id"] for _, c in walk(deleted)] == ["e"], "deleted parent must keep its replies"
    assert count_more(deleted) == 0

    assert post_id("https://www.reddit.com/r/X/comments/1Ab2C/title/") == "1ab2c"
    assert post_id("t3_ABC") == "abc"
    print("selftest ok")


def main(argv):
    p = argparse.ArgumentParser(description="Fetch a full Reddit thread tree for free (Arctic Shift + OAuth fallback).")
    p.add_argument("target", nargs="?", help="thread URL, redd.it/<id>, t3_<id>, or bare id")
    p.add_argument("--flat", action="store_true", help="flat list instead of nested tree")
    p.add_argument("--out", help='output path ("-" for stdout)')
    p.add_argument("--fresh", action="store_true", help="force the live official API (needs OAuth creds)")
    p.add_argument("--selftest", action="store_true", help="run offline parser checks and exit")
    a = p.parse_args(argv)
    if a.selftest:
        return selftest()
    if not a.target:
        p.error("a thread URL or id is required (or pass --selftest)")
    try:
        run(a.target, flat=a.flat, out=a.out, force_fresh=a.fresh)
    except FetchError as e:
        raise SystemExit(str(e))


if __name__ == "__main__":
    main(sys.argv[1:])
