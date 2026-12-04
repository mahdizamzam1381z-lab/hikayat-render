# reddit-search

A Claude Code skill that searches Reddit for community opinions, recommendations,
troubleshooting advice, and real-world experiences via the PullPush and Arctic Shift
APIs (no auth required).

## Install (global skill)

Clone into your Claude Code skills directory:

```bash
git clone <this-repo-url> ~/.claude/skills/reddit-search
```

Restart Claude Code (or start a new session). The skill registers automatically as
`reddit-search` and can be invoked when you need community-driven knowledge from Reddit.

## Contents

- `SKILL.md` — skill definition and workflow
- `references/` — API playbook, search strategies, output shapes
- `scripts/smoke-test-reddit.sh` — quick API connectivity check
