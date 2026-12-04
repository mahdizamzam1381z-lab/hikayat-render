---
name: reddit-thread
description: >-
  Download a complete Reddit thread for free — the post plus its FULL nested
  comment tree, with every comment's score, author, flair, and edited/deleted
  state — without a Reddit API key. Use this whenever the user wants to scrape,
  parse, pull, fetch, archive, or analyze a Reddit thread, post, or its comments
  (e.g. "grab this r/AskReddit thread", "get all the comments from this Reddit
  link", "parse this subreddit post", "I need the full discussion with upvotes").
  Trigger even when the user just pastes a reddit.com/comments URL and asks to
  "get the data" or "summarize the replies" — anonymous reddit .json is blocked
  in 2026, so reach for this skill instead of curling reddit.com directly.
---

# Reddit thread → full comment tree

## Why this exists

In 2026 anonymous `reddit.com/...json` returns **403** (anti-bot wall), `.rss`
gives only top-level comments without scores, and the official API needs a
registered app. This skill sidesteps all that: **Arctic Shift**, a free public
Reddit archive, returns the whole comment forest — already expanded, deeply
nested, every node scored — from one keyless HTTP request.

## How to use it

Run the bundled script with a thread URL or id. It writes a JSON file and prints
a one-line summary to stderr.

```bash
python3 scripts/fetch_thread.py "https://www.reddit.com/r/AskReddit/comments/1udshc0/..."
# -> [arctic-shift] 5061 comments, depth 20, all_scored=True -> 1udshc0.json
```

Accepts a full URL, `t3_<id>`, or a bare base36 id. Useful flags:

- `--flat` — emit a flat list (`depth, parent_id, author, score, body, ...`)
  instead of the nested tree. Better when you'll summarize or load into a table;
  the nested form preserves reply structure.
- `--out PATH` — where to write (`-` = stdout, so you can pipe into `jq`).
- `--fresh` — force the live official API (needs OAuth creds; errors without).

The output JSON has `post` (title/author/score/flair/selftext), `comments`
(nested tree or flat list), `summary`, and `source` (`arctic-shift` or
`oauth-live`). The `summary` carries `comments`, `max_depth`, `all_scored`, and —
so completeness is never silently overstated — `complete` plus `more_stubs`: a
non-zero `more_stubs` means the thread is huge enough to exceed the archive's
tree limit and some replies stayed collapsed (a note tells you to pull the rest
live via PRAW).

## The one gotcha: fresh threads

Arctic Shift is an **archive**, so scores and `num_comments` settle for ~36h
after a thread is posted. The script detects this automatically:

- Thread **older than 36h** → Arctic Shift numbers are final, just use them.
- Thread **younger than 36h** → if Reddit OAuth creds are present in the
  environment, the script transparently switches to the **live official API**
  for accurate scores. If not, it still returns the full tree but prints a
  `! ...scores may be unripe` note.

To enable the live path, register a **script**-type app at
<https://www.reddit.com/prefs/apps> and export:

```bash
export REDDIT_CLIENT_ID=... REDDIT_CLIENT_SECRET=... \
       REDDIT_USERNAME=... REDDIT_PASSWORD=...
```

This is free (official free tier ~100 requests/min). For a *huge* brand-new
thread where you need every deep reply live, the script's one-page OAuth grab
isn't enough — fall back to PRAW (`pip install praw`) and
`submission.comments.replace_more(limit=None)`.

## Verify it still works

The endpoints drift over time. Two quick checks:

```bash
python3 scripts/fetch_thread.py --selftest   # offline parser check, prints "selftest ok"
python3 scripts/fetch_thread.py "<any reddit thread url>"   # live end-to-end
```

If Arctic Shift ever changes shape or goes down, the next fallbacks (in order)
are: PullPush.io (`api.pullpush.io/reddit/search/comment/?link_id=<id>` — flat,
rebuild the tree by `parent_id`), then a self-hosted Redlib instance (HTML), then
the official OAuth API as the canonical source.
