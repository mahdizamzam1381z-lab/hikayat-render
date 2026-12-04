# Search Strategies

## Source Selection

| Need | Source | Why |
|------|--------|-----|
| Search posts by keyword | PullPush | Full-text search across all of Reddit, sort by score or time |
| Search comments by keyword | PullPush | Find specific advice, solutions, or mentions in comments |
| Read a full thread | Arctic Shift | Hierarchical comment tree with scores |
| Subreddit discovery | Arctic Shift | Search by name prefix, sort by subscribers |
| Subreddit metadata | Arctic Shift | Subscriber count, description, creation date |
| Trend analysis | Arctic Shift | Aggregation by time, author, or subreddit |
| Real-time data | Reddit JSON API | Live scores and upvote ratios (blocked in many environments) |
| Broad discovery | Web search | `site:reddit.com` queries as fallback |

## Endpoint Selection Matrix

### PullPush (primary search)

| Intent | Endpoint | Key Parameters |
|--------|----------|----------------|
| Best posts on a topic | `/reddit/search/submission/` | `q=...&sort_type=score&sort=desc` |
| Recent posts on a topic | `/reddit/search/submission/` | `q=...&sort_type=created_utc&sort=desc&after=30d` |
| Most-discussed posts | `/reddit/search/submission/` | `q=...&sort_type=num_comments&sort=desc` |
| Posts in a subreddit | `/reddit/search/submission/` | `q=...&subreddit=python&sort_type=score&sort=desc` |
| High-score posts only | `/reddit/search/submission/` | `q=...&score=>50` |
| Comments with solutions | `/reddit/search/comment/` | `q=solved+OR+fixed+OR+solution&subreddit=...` |
| Comments on a specific post | `/reddit/search/comment/` | `link_id=POST_ID` |

### Arctic Shift (threads, metadata, aggregation)

| Intent | Endpoint | Key Parameters |
|--------|----------|----------------|
| Full comment thread | `/api/comments/tree` | `link_id=POST_ID&limit=200` |
| Top-level comments only | `/api/comments/search` | `link_id=POST_ID&parent_id=` (empty = top-level) |
| Subreddit info | `/api/subreddits/search` | `subreddit=python` |
| Find subreddits | `/api/subreddits/search` | `subreddit_prefix=python&sort_type=subscribers` |
| Post volume over time | `/api/posts/search/aggregate` | `subreddit=...&aggregate=created_utc&frequency=month` |
| Top authors in subreddit | `/api/posts/search/aggregate` | `subreddit=...&aggregate=author` |

### Web Search (fallback)

| Intent | Query Pattern |
|--------|--------------|
| Best posts on a topic | `site:reddit.com <topic> best OR top OR recommendations` |
| Posts in a specific subreddit | `site:reddit.com/r/<subreddit> <query>` |
| Troubleshooting | `site:reddit.com "<error message>" fix OR solved` |
| Comparison | `site:reddit.com <X> vs <Y>` |
| Recommendations | `site:reddit.com best <category> <year>` |

## Subreddit Discovery

When the right subreddit is not obvious, use these strategies:

1. **Arctic Shift subreddit search**: Search by name prefix to find related subreddits sorted by subscriber count
2. **PullPush cross-subreddit search**: Search globally, then note which subreddits appear most in results
3. **Check common subreddits by domain**:

| Domain | Subreddits |
|--------|------------|
| Programming | r/programming, r/webdev, r/learnprogramming, r/cscareerquestions, r/experienceddevs |
| Python | r/Python, r/learnpython, r/django, r/flask |
| JavaScript | r/javascript, r/reactjs, r/node, r/typescript, r/nextjs |
| Rust | r/rust, r/learnrust |
| Go | r/golang |
| DevOps | r/devops, r/sysadmin, r/kubernetes, r/docker |
| Data Science | r/datascience, r/MachineLearning, r/statistics, r/LanguageTechnology |
| AI / LLMs | r/LocalLLaMA, r/MachineLearning, r/artificial, r/ChatGPT, r/ClaudeAI |
| Linux | r/linux, r/linuxquestions, r/archlinux, r/ubuntu |
| Gaming | r/gaming, r/pcgaming, r/Games, r/buildapc |
| Hardware | r/buildapc, r/hardware, r/laptops, r/monitors |
| Finance | r/personalfinance, r/investing, r/financialindependence |
| Career | r/cscareerquestions, r/experienceddevs, r/jobs |
| Self-hosting | r/selfhosted, r/homelab, r/homeserver |
| Privacy / Security | r/privacy, r/netsec, r/cybersecurity |
| General tech | r/technology, r/gadgets |
| General advice | r/askreddit, r/NoStupidQuestions |

## Query Construction

### PullPush Keywords

- Use specific terms: `q=react+server+components` not just `q=react`
- Combine topic with intent: `q=best+IDE+python+2025` or `q=typescript+vs+javascript+performance`
- Use quoted phrases for exact matching: `q="error handling"+best+practices+golang`
- Searches are case-insensitive and regex-based

### PullPush Filters

Combine keyword search with filters for precise results:

```bash
# High-score posts about Docker in the last year
curl -sS 'https://api.pullpush.io/reddit/search/submission/?q=docker+networking&subreddit=devops&score=>20&after=1y&sort_type=score&sort=desc&size=25'
```

### Arctic Shift Search Syntax

Comments use PostgreSQL full-text search:

- `Word1 Word2` — both terms required, any order
- `"Word1 Word2"` — exact phrase
- `Word1 OR Word2` — either term
- `Word1 -Word2` — include Word1, exclude Word2

### Reddit Search Prefixes (Reddit JSON API only)

| Prefix | Example | Effect |
|--------|---------|--------|
| `self:yes` | `self:yes python async` | Only self-posts |
| `self:no` | `self:no python tutorial` | Only link posts |
| `flair:` | `flair:discussion` | Filter by post flair |
| `site:` | `site:github.com` | Posts linking to a specific domain |
| `author:` | `author:username` | Posts by a specific user |

## Ranking Signals

### Post-Level Signals

| Signal | Weight | Notes |
|--------|--------|-------|
| `score` | High | Net upvotes; primary popularity indicator |
| `num_comments` | High | More comments usually means more substantive discussion |
| Recency (`created_utc`) | Varies | Critical for tech topics (tools change fast); less important for evergreen topics |
| Subreddit relevance | High | A post in a domain-specific subreddit is more valuable than one in a general sub |

### Comment-Level Signals

| Signal | Weight | Notes |
|--------|--------|-------|
| `score` | High | Highly upvoted comments reflect community agreement |
| `is_submitter` | Medium | OP follow-ups often contain resolution or additional context |
| `distinguished` | Medium | Moderator comments may contain official guidance |
| Detail level | High | Longer comments with specifics usually beat short agreement comments |
| Links/references | Medium | Comments linking to docs, repos, or articles add credibility |

## Deduplication

- Deduplicate posts by ID
- Cross-posted content will have different IDs but the same `url` — collapse by URL when relevant
- The same question asked in different subreddits may have different (and complementary) answers; keep both but note the overlap

## Deleted Content

- Posts and comments show `[deleted]` or `[removed]` when deleted by user or moderator
- PullPush and Arctic Shift may retain the original content from before deletion (archival data)
- If content is truly missing, note this as a gap

## Multi-Step Search Patterns

### Topic Survey

Goal: understand what Reddit thinks about a broad topic.

1. PullPush submission search sorted by score, global (no subreddit filter)
2. Note which subreddits appear most in results
3. Re-search within the top 2-3 subreddits for more targeted results
4. Fetch comment trees for the highest-scoring posts via Arctic Shift
5. Synthesize across subreddits

### Opinion Gathering

Goal: understand community sentiment on a specific question.

1. PullPush submission search in relevant subreddits, sorted by score
2. Also search sorted by `num_comments` to find most-discussed threads
3. Fetch comment trees for top posts
4. Identify majority and minority viewpoints from comment scores
5. Separate consensus from dissent in synthesis

### Troubleshooting

Goal: find solutions to a specific technical problem.

1. PullPush submission search with exact error message or symptom in quotes
2. Also search PullPush comments for solution-indicating terms: `solved`, `fixed`, `this worked`
3. Fetch comment trees for the most relevant posts
4. Look for confirmed solutions (OP replies saying "this worked")
5. Prioritize recent solutions over old ones for tech issues

### Comparison / Recommendation

Goal: compare options or find recommendations.

1. PullPush search for `X vs Y` or `best X for Y` patterns, sorted by score
2. Search across multiple relevant subreddits
3. Fetch comment trees for top threads
4. Note when recommendations come with caveats or conditions
5. Check if recommendations have changed over time (compare recent vs older posts)

### Deep Thread Analysis

Goal: thoroughly analyze a single important thread.

1. Find the post via PullPush or web search
2. Extract the post ID from the permalink (the alphanumeric string after `/comments/`)
3. Fetch full comment tree from Arctic Shift with high limit: `limit=500` or more
4. Analyze top-level comments by score
5. Follow important reply chains for context
