# Reddit Data API Playbook

Three ways to access Reddit data, listed by reliability in hosted environments:

1. **PullPush API** — primary for post and comment search (no auth, works everywhere)
2. **Arctic Shift API** — primary for comment trees, subreddit metadata, aggregations (no auth, works everywhere)
3. **Reddit JSON API** — secondary, only works from non-datacenter IPs (append `.json` to any Reddit URL)

No API keys or environment variables are required for any of these.

---

## PullPush API

Base URL: `https://api.pullpush.io`

PullPush archives Reddit data and exposes it via a free search API. Best for full-text search across all of Reddit with score, comment count, and time filters.

### Submission Search

```bash
curl -sS 'https://api.pullpush.io/reddit/search/submission/?q=best+terminal+emulator&subreddit=linux&sort_type=score&sort=desc&size=10'
```

Parameters:

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `q` | string | — | Keyword search across title and selftext |
| `title` | string | — | Search titles only |
| `selftext` | string | — | Search post body only |
| `ids` | string | — | Comma-delimited base36 IDs (max 100) |
| `subreddit` | string | — | Filter by subreddit name |
| `author` | string | — | Filter by username |
| `size` | int | 25 | Results to return (max 100) |
| `sort` | string | `desc` | `asc` or `desc` |
| `sort_type` | string | `created_utc` | `score`, `num_comments`, or `created_utc` |
| `after` | epoch or relative | — | Results after this time. Accepts epoch seconds or relative strings: `30d`, `4h`, `2m` |
| `before` | epoch or relative | — | Results before this time |
| `score` | int or string | — | Filter by score: `10`, `>10`, `<5` |
| `num_comments` | int or string | — | Filter by comment count: `10`, `>10`, `<5` |
| `over_18` | string | — | `true` or `false` |
| `is_video` | string | — | `true` or `false` |

### Comment Search

```bash
curl -sS 'https://api.pullpush.io/reddit/search/comment/?q=async+best+practices&subreddit=python&sort_type=score&sort=desc&size=10'
```

Parameters:

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `q` | string | — | Keyword search in comment body |
| `ids` | string | — | Comma-delimited base36 IDs (max 100) |
| `subreddit` | string | — | Filter by subreddit |
| `author` | string | — | Filter by username |
| `link_id` | string | — | Filter by parent submission (base36 ID, e.g., `abc123` not `t3_abc123`) |
| `size` | int | 100 | Results to return (max 100) |
| `sort` | string | `desc` | `asc` or `desc` |
| `sort_type` | string | `created_utc` | `score` or `created_utc` |
| `after` | epoch or relative | — | Results after this time |
| `before` | epoch or relative | — | Results before this time |

### Response Format

```json
{
  "data": [ ... ],
  "metadata": { "query_str": "'test'", "lang_id": "regex" },
  "error": null
}
```

Key submission fields in `data[]`:

| Field | Description |
|-------|-------------|
| `id` | Base36 post ID |
| `title` | Post title |
| `selftext` | Post body text |
| `author` | Username |
| `subreddit` | Subreddit name |
| `score` | Net upvotes |
| `num_comments` | Comment count |
| `created_utc` | Unix timestamp |
| `permalink` | Relative URL path |
| `url` | Link target or self URL |
| `is_self` | `true` for self-posts |
| `over_18` | NSFW flag |
| `link_flair_text` | Post flair |
| `domain` | Link domain |
| `name` | Fullname (e.g., `t3_abc123`) |

Key comment fields in `data[]`:

| Field | Description |
|-------|-------------|
| `id` | Base36 comment ID |
| `body` | Comment text |
| `author` | Username |
| `subreddit` | Subreddit name |
| `score` | Net upvotes |
| `created_utc` | Unix timestamp |
| `link_id` | Parent submission fullname (e.g., `t3_abc123`) |
| `parent_id` | Parent comment or submission fullname |
| `permalink` | Relative URL path |
| `is_submitter` | Whether commenter is OP |

### Pagination

No offset parameter. Use time-based cursor pagination: set `before` to the `created_utc` of the last result in the current page.

### Rate Limits

- Approximately 15 requests/minute (soft), 30 requests/minute (hard)
- Approximately 1000 requests/hour
- No rate limit headers returned
- No API key required

### Limitations

- Data may lag behind live Reddit by hours to days (archival source)
- Max 100 results per request
- Complex queries can time out
- Searches are regex-based and case-insensitive

---

## Arctic Shift API

Base URL: `https://arctic-shift.photon-reddit.com`

Arctic Shift provides Reddit archival data with unique features: hierarchical comment trees, subreddit metadata, aggregations, and time series. Best for reading full threads and subreddit exploration.

### Post Search

```bash
curl -sS 'https://arctic-shift.photon-reddit.com/api/posts/search?query=best+IDE&subreddit=python&limit=10&sort=desc'
```

Parameters:

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `query` | string | — | Search title and selftext combined |
| `title` | string | — | Search titles only (requires `author` or `subreddit`) |
| `selftext` | string | — | Search body only (requires `author` or `subreddit`) |
| `subreddit` | string | — | Filter by subreddit |
| `author` | string | — | Filter by username |
| `link_flair_text` | string | — | Filter by post flair |
| `over_18` | boolean | — | NSFW filter |
| `after` | date | — | Posts after this date |
| `before` | date | — | Posts before this date |
| `limit` | int or `auto` | 25 | 1-100, or `auto` (returns 100-1000) |
| `sort` | string | — | `asc` or `desc` by `created_utc` |
| `fields` | string | — | Comma-separated field selection |

Date formats: epoch seconds, ISO 8601 (`2025-01-01`), or relative (`1year`, `3m`, `2d`, `1hour`).

### Comment Search

```bash
curl -sS 'https://arctic-shift.photon-reddit.com/api/comments/search?body=solved+my+issue&subreddit=python&limit=10'
```

Parameters:

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `body` | string | — | Keyword search (requires `author`, `subreddit`, `link_id`, or `parent_id`) |
| `subreddit` | string | — | Filter by subreddit |
| `author` | string | — | Filter by username |
| `link_id` | ID | — | Filter by parent post (base36 ID) |
| `parent_id` | ID or empty | — | Parent comment ID. Empty string = top-level only |
| `after` | date | — | Comments after this date |
| `before` | date | — | Comments before this date |
| `limit` | int or `auto` | 25 | 1-100 |
| `sort` | string | — | `asc` or `desc` |
| `fields` | string | — | Comma-separated field selection |

### Comment Tree

Retrieve the full hierarchical comment tree for a post. This is the key feature that neither PullPush nor web search can provide.

```bash
curl -sS 'https://arctic-shift.photon-reddit.com/api/comments/tree?link_id=abc123&limit=100'
```

Parameters:

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `link_id` | ID | required | Post ID (base36, with or without `t3_` prefix) |
| `parent_id` | ID | — | Return only subtree under this comment |
| `limit` | int | 50 | 1-25000. Use ~9999 to get all comments |
| `start_breadth` | int | 4 | Collapse sibling comments beyond this index |
| `start_depth` | int | 4 | Collapse replies beyond this depth |

Response structure:

```json
{
  "data": [
    {
      "kind": "t1",
      "data": {
        "id": "abc123",
        "author": "username",
        "body": "comment text",
        "score": 42,
        "created_utc": 1700000000,
        "link_id": "t3_xyz789",
        "parent_id": "t3_xyz789",
        "permalink": "/r/python/comments/xyz789/.../abc123/",
        "is_submitter": false
      }
    },
    {
      "kind": "more",
      "data": { "children": ["id1", "id2"] }
    }
  ]
}
```

### Subreddit Info

```bash
curl -sS 'https://arctic-shift.photon-reddit.com/api/subreddits/search?subreddit=python&fields=display_name,subscribers,public_description,created_utc'
```

### Subreddit Search by Prefix

```bash
curl -sS 'https://arctic-shift.photon-reddit.com/api/subreddits/search?subreddit_prefix=python&sort_type=subscribers&limit=10'
```

Parameters for subreddit search:

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `subreddit` | string | — | Exact name match |
| `subreddit_prefix` | string | — | Name prefix match |
| `min_subscribers` | int | — | Minimum subscriber count |
| `max_subscribers` | int | — | Maximum subscriber count |
| `over18` | boolean | — | NSFW filter |
| `limit` | int | 25 | 1-1000 |
| `sort_type` | string | `subscribers` | `created_utc`, `subscribers`, or `subreddit` |
| `sort` | string | `desc` | `asc` or `desc` |

### Aggregation

Count posts or comments grouped by time, author, or subreddit.

```bash
# Posts per month in r/python over the last year
curl -sS 'https://arctic-shift.photon-reddit.com/api/posts/search/aggregate?subreddit=python&aggregate=created_utc&frequency=month&after=1year'
```

### Post/Comment Lookup by ID

```bash
curl -sS 'https://arctic-shift.photon-reddit.com/api/posts/ids?ids=abc123,def456'
curl -sS 'https://arctic-shift.photon-reddit.com/api/comments/ids?ids=ghi789'
```

### Response Format

```json
{
  "data": [
    {
      "id": "abc123",
      "title": "Post title",
      "author": "username",
      "subreddit": "python",
      "score": 150,
      "num_comments": 42,
      "created_utc": 1700000000,
      "permalink": "/r/python/comments/abc123/...",
      ...
    }
  ]
}
```

### Rate Limits

- 30 requests per ~41-second window
- Rate limit headers returned: `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`
- No API key required

### Limitations

- `title` and `selftext` search require `author` or `subreddit` to be set (use `query` for unrestricted search)
- `body` (comment search) requires `author`, `subreddit`, `link_id`, or `parent_id`
- Score and num_comments may be 0 or 1 for posts less than ~36 hours old (data not yet updated from dumps)
- Queries on very active subreddits may time out — narrow with date filters
- Community-run service with no uptime guarantees

---

## Reddit JSON API (Secondary)

Reddit's native JSON API is available by appending `.json` to any Reddit URL. It provides real-time data with exact scores, upvote ratios, and full comment threads.

**Important**: Reddit blocks this API from most cloud and datacenter environments, returning 403 Forbidden or Cloudflare challenge pages. Only use this when running from a non-datacenter IP (e.g., local development). A custom `User-Agent` header is required.

### Quick Reference

| Endpoint | Example |
|----------|---------|
| Global search | `https://www.reddit.com/search.json?q=test&sort=top&t=year&limit=10` |
| Subreddit search | `https://www.reddit.com/r/python/search.json?q=async&restrict_sr=1&sort=top&t=year&limit=10` |
| Subreddit listing | `https://www.reddit.com/r/python/top.json?t=month&limit=10` |
| Post comments | `https://www.reddit.com/r/python/comments/{id}/.json?sort=top&limit=50` |
| Subreddit about | `https://www.reddit.com/r/python/about.json` |
| User submissions | `https://www.reddit.com/user/{name}/submitted.json?sort=top&t=all&limit=10` |
| Domain feed | `https://www.reddit.com/domain/{domain}/new.json?limit=10` |

All requests require a custom `User-Agent` header. Rate limit: ~10 requests/minute, space requests 6 seconds apart.

### Detecting Blocked Access

If curl returns 403 Forbidden, a Cloudflare challenge page, or an empty response, the environment blocks direct access. Fall back to PullPush and Arctic Shift.

---

## Recommended Access Patterns

### Search for posts on a topic

Use PullPush submission search. Sort by score for best posts, by created_utc for recent posts.

```bash
# Best posts about "vim vs neovim" in the last year, sorted by score
curl -sS 'https://api.pullpush.io/reddit/search/submission/?q=vim+vs+neovim&sort_type=score&sort=desc&after=1y&size=25'

# Same but limited to r/neovim
curl -sS 'https://api.pullpush.io/reddit/search/submission/?q=vim+vs+neovim&subreddit=neovim&sort_type=score&sort=desc&size=25'
```

### Read a full comment thread

Use Arctic Shift comment tree. Extract the post ID from a permalink or search result.

```bash
# Get the comment tree for post abc123
curl -sS 'https://arctic-shift.photon-reddit.com/api/comments/tree?link_id=abc123&limit=200'
```

### Search for comments containing specific advice

Use PullPush comment search or Arctic Shift comment search.

```bash
# Find comments mentioning "solved" in r/python
curl -sS 'https://api.pullpush.io/reddit/search/comment/?q=solved&subreddit=python&sort_type=score&sort=desc&size=25'
```

### Discover relevant subreddits

Use Arctic Shift subreddit search.

```bash
# Find subreddits with "python" in the name, sorted by subscribers
curl -sS 'https://arctic-shift.photon-reddit.com/api/subreddits/search?subreddit_prefix=python&sort_type=subscribers&limit=10'
```

### Get subreddit metadata

Use Arctic Shift subreddit search with exact name.

```bash
curl -sS 'https://arctic-shift.photon-reddit.com/api/subreddits/search?subreddit=python&fields=display_name,subscribers,public_description,created_utc'
```

---

## Environment Variables

This skill requires no API keys or environment variables. All three APIs (PullPush, Arctic Shift, Reddit JSON) are unauthenticated.
