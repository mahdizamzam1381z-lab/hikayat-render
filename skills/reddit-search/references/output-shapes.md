# Output Shapes

Use this file when deciding how to present Reddit search results to the user.

## Discussion Summary

Use when the user asks "what does Reddit think about X" or wants a general overview.

Template:

- Search scope: subreddits searched, queries used, time window
- Top posts: 3 to 5 posts with titles, scores, comment counts, and permalink URLs
- Key themes from comment threads
- Consensus view with supporting evidence (scores, multiple threads agreeing)
- Notable dissenting opinions
- Caveats or limitations

## Recommendation List

Use when the user asks for product, tool, or approach recommendations.

Template:

- Search scope
- Top recommendations in ranked order
- For each recommendation: what it is, why Reddit recommends it, typical use case, caveats
- Source posts with scores and links
- Common "avoid" mentions if any
- Note when recommendations are time-sensitive (tools and products change)

## Thread Digest

Use when the user asks about a specific discussion thread or wants detailed thread analysis.

Template:

- Post title, subreddit, score, and link
- Original post summary
- Top comments summarized (include score and author for each)
- Key takeaways
- Unresolved questions or disagreements in the thread

## Troubleshooting Answer

Use when the user is looking for solutions to a problem.

Template:

- The problem as described
- Confirmed solutions (with links to source threads and comment scores)
- For each solution: steps, requirements, and any reported side effects
- Workarounds if no clean solution exists
- Related issues or common follow-up problems
- Note whether solutions are recent or potentially outdated

## Trend Overview

Use when the user wants to understand how sentiment or recommendations have changed over time.

Template:

- Search scope and time window
- Timeline of key posts (ordered chronologically)
- How community opinion has shifted
- Current consensus vs. historical consensus
- What caused the shift (if identifiable from threads)

## Link Collection

Use when the user wants curated links or resources that Reddit has surfaced.

Template:

- Search scope
- Links grouped by category or theme
- For each link: title, URL, Reddit post that surfaced it (with score), brief description
- Subreddit source for each link

## Attribution Rules

Always include enough context for the user to verify and explore further:

- Post title
- Subreddit (as `r/subreddit`)
- Score at time of retrieval
- Number of comments
- Permalink URL (full URL: `https://www.reddit.com` + permalink)
- Post date (human-readable, e.g., "March 2025")

For individual comments:

- Author (as `u/username`)
- Comment score
- Whether the commenter is the original poster (`[OP]`)

Note on data freshness: scores and comment counts from PullPush and Arctic Shift are archival and may not reflect the very latest values. For posts less than ~36 hours old, scores may be inaccurate.

Flag these explicitly when relevant:

- Post is archived (older than 6 months, no new votes or comments)
- Post or comment was controversial (low upvote ratio, if available)
- Subreddit is small or niche (may not represent broad consensus)
- Content may be outdated for the topic
