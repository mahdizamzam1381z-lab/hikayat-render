---
name: reddit-search
description: >
  Search Reddit for community opinions, recommendations, troubleshooting advice, discussions,
  and real-world experiences. Use when the agent needs to find what real people think about a
  topic, gather product or tool recommendations, diagnose issues from community threads,
  compare community sentiment, or surface practical advice that does not appear in formal
  documentation.
# Claude Code settings (ignored by other platforms)
context: fork
agent: general-purpose
model: opus
---

# Reddit Search

## Overview

Use this skill to search Reddit for community-driven knowledge: opinions, recommendations, troubleshooting threads, comparisons, and real-world experiences.

## Tool Guidance

Reddit data is accessed through three sources. Use them in this order of preference:

1. **PullPush API** (primary for search): Use `curl` to search posts and comments across all of Reddit. No auth required. Works from all environments including cloud/hosted. Returns full metadata: scores, comment counts, timestamps, authors.
2. **Arctic Shift API** (primary for threads and metadata): Use `curl` to fetch full comment trees, subreddit info, and aggregations. No auth required. Works from all environments.
3. **Reddit JSON API** (secondary): Append `.json` to any Reddit URL. Provides real-time data but Reddit blocks this from most hosted environments. Only use when PullPush and Arctic Shift are insufficient and the environment allows direct Reddit access.

If all API access fails, fall back to:

- **Web search**: Use `site:reddit.com` queries for discovery
- **Web fetch**: Read specific Reddit thread URLs

Read [api-playbook.md](./references/api-playbook.md) for complete endpoint documentation, curl examples, and rate limits.

## Workflow

### 1. Understand the intent

If the user asks broadly, infer a balanced approach:

- Search relevant subreddits first, then global search
- Prioritize high-score posts with substantive comment threads
- Include both recent and all-time top content when relevant

### 2. Choose the endpoint

Read [api-playbook.md](./references/api-playbook.md) for endpoint details, curl examples, and rate-limiting rules.

Default strategy:

- **Search for posts**: PullPush submission search — supports full-text search, score/time sorting, subreddit filtering
- **Search for comments**: PullPush comment search — find specific advice or solutions in comment text
- **Read a thread**: Arctic Shift comment tree — returns hierarchical comments with scores for any post ID
- **Subreddit discovery**: Arctic Shift subreddit search — find subreddits by name prefix and subscriber count
- **Subreddit info**: Arctic Shift subreddit search with exact name — get subscriber counts and descriptions
- **Trend analysis**: Arctic Shift aggregation — count posts per time period, top authors, top subreddits

### 3. Build the query

Read [search-strategies.md](./references/search-strategies.md) for query construction, subreddit discovery, and multi-step search patterns.

Expand the user topic into:

- Core keywords
- Quoted phrases for exact matches
- Alternative terms and synonyms
- Subreddit filter when the relevant community is known
- Time filters matched to intent (`after=1y` for recent, omit for all-time)
- Sort by `score` for best content, `created_utc` for recent content

### 4. Gather results

Search for posts using PullPush. For each post, capture:

- Title
- Subreddit
- Score
- Number of comments
- Post ID (for fetching comment tree later)
- Permalink
- Author
- Creation date
- Self-text or link URL

Use multiple queries or subreddits in parallel when possible. Aim for 15 to 30 candidate posts before filtering, unless the user wants a quick answer.

Deduplicate by post ID.

### 5. Read threads

For the most promising posts (highest score, most comments, most relevant), fetch the full comment tree using Arctic Shift's comment tree endpoint.

```bash
curl -sS 'https://arctic-shift.photon-reddit.com/api/comments/tree?link_id=POST_ID&limit=200'
```

Focus on:

- Top-level comments with high scores
- Detailed replies with specific advice or experience
- Comments with links to resources
- Dissenting views or caveats

Skip deleted comments, bot responses, and low-score noise.

### 6. Filter and rank

Read [search-strategies.md](./references/search-strategies.md) for ranking signals and deduplication rules.

Rank results by:

- Relevance to the user's question
- Post score
- Comment quality and depth
- Recency (when time-sensitive)
- Subreddit authority for the topic

Separate these categories when relevant:

- Personal experience reports
- Expert or professional advice
- Product or tool recommendations
- Troubleshooting solutions
- Meta-discussion or opinions

### 7. Synthesize for the user

Read [output-shapes.md](./references/output-shapes.md) for output templates and attribution rules.

The answer should:

- Start with the key finding or recommendation
- State which subreddits and queries were searched
- Present the best posts and comments with scores and links
- Highlight consensus views and notable dissent
- Flag when advice may be outdated or context-dependent

### 8. Handle limitations

Be explicit about:

- Data freshness — PullPush and Arctic Shift are archival; very recent posts (< 36 hours) may have inaccurate scores
- Deleted or removed content that cannot be retrieved
- Subreddits that are private or quarantined
- Rate limiting if too many requests were needed
- Selection bias inherent in Reddit (demographics, voting patterns)
- When a topic has very few Reddit discussions

Do not:

- Invent post scores, comment counts, or usernames
- Present a single comment as community consensus
- Ignore highly upvoted dissenting views
- Treat Reddit advice as authoritative fact without noting the source

## Minimum Output Standard

Every substantial response should include:

- The search scope (subreddits searched, queries used, time window)
- Top posts with scores, comment counts, and permalink URLs
- Key insights synthesized from comment threads
- Any important caveats, gaps, or conflicting views
- Attribution to specific posts and comments

## References

- API endpoints and rate-limiting rules: [api-playbook.md](./references/api-playbook.md)
- Query construction and search patterns: [search-strategies.md](./references/search-strategies.md)
- Output templates and attribution: [output-shapes.md](./references/output-shapes.md)
