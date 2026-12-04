# reddit-thread

A [Claude Code](https://claude.com/claude-code) skill that downloads a **complete
Reddit thread** — the post plus its **full nested comment tree, every comment
scored** — for free, with **no Reddit API key**.

In 2026 anonymous `reddit.com/...json` returns `403` (anti-bot wall), and `.rss`
gives only top-level comments without scores. This skill goes through
[Arctic Shift](https://github.com/ArthurHeitmann/arctic_shift), a free public
Reddit archive: one keyless HTTP request returns the whole comment forest,
already expanded and deeply nested, with `score`, `author`, `author_flair_text`,
`edited`/`deleted` state and `parent_id` on every node.

## Install

Drop it into your Claude Code skills directory:

```bash
git clone https://github.com/mikekonoval/reddit-thread.git ~/.claude/skills/reddit-thread
```

Claude will then trigger it automatically whenever you ask to scrape, parse, or
pull a Reddit thread. You can also run the script directly — it has no
dependencies beyond Python 3 standard library.

## Usage

```bash
python3 scripts/fetch_thread.py "https://www.reddit.com/r/AskReddit/comments/1udshc0/..."
# [arctic-shift] 5061 comments, depth 20, all_scored=True -> 1udshc0.json
```

Accepts a full URL, `redd.it/<id>`, `t3_<id>`, or a bare base36 id. Flags:

| flag | effect |
|---|---|
| `--flat` | flat list (`depth, parent_id, author, score, body, …`) instead of the nested tree |
| `--out PATH` | where to write (`-` = stdout, pipe into `jq`) |
| `--fresh` | force the live official-API path (see below) |
| `--selftest` | run offline parser checks and exit |

Output JSON: `post` (title/author/score/flair/selftext), `comments` (nested tree
or flat list), `summary`, `source`. The `summary` includes `complete` and
`more_stubs` — for a thread big enough to exceed the archive's tree limit, the
overflow stays collapsed and `complete` is `false` (a note points you to PRAW for
the rest), so completeness is never silently overstated.

## The one caveat: fresh threads

Arctic Shift is an **archive**, so a thread's scores settle for ~36h after it's
posted. The script detects this automatically:

- **older than 36h** → archive numbers are final, used as-is.
- **younger than 36h** (or not yet archived) → if Reddit OAuth creds are in the
  environment, it transparently switches to the **live official API**; otherwise
  it still returns the full tree but prints a `! scores may be unripe` note.

To enable the live path, register a **script**-type app at
<https://www.reddit.com/prefs/apps> and export:

```bash
export REDDIT_CLIENT_ID=... REDDIT_CLIENT_SECRET=... \
       REDDIT_USERNAME=... REDDIT_PASSWORD=...
```

Free (official tier ~100 req/min). For a *huge* brand-new thread needing every
deep reply live, use [PRAW](https://praw.readthedocs.io)'s
`submission.comments.replace_more(limit=None)`.

## Fallback chain

If Arctic Shift ever changes shape or goes down: PullPush.io
(`api.pullpush.io/reddit/search/comment/?link_id=<id>` — flat, rebuild by
`parent_id`) → a self-hosted [Redlib](https://github.com/redlib-org/redlib)
instance (HTML) → the official OAuth API as the canonical source.

## Credits

Comment data comes from [Arctic Shift](https://github.com/ArthurHeitmann/arctic_shift)
by Arthur Heitmann — an independent free Reddit archive. This skill is just a
thin client; please be considerate with its rate limits.

## License

MIT — see [LICENSE](LICENSE).
