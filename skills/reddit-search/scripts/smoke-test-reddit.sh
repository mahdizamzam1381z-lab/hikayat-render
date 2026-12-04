#!/usr/bin/env bash

set -u

USER_AGENT="${USER_AGENT:-reddit-search-skill/1.0}"
SLEEP_SECONDS=3

pass_count=0
warn_count=0
fail_count=0

report() {
  printf '%-28s %-5s %s\n' "$1" "$2" "$3"
}

mark_pass() {
  pass_count=$((pass_count + 1))
  report "$1" "PASS" "$2"
}

mark_warn() {
  warn_count=$((warn_count + 1))
  report "$1" "WARN" "$2"
}

mark_fail() {
  fail_count=$((fail_count + 1))
  report "$1" "FAIL" "$2"
}

fetch_capture() {
  local __var_name="$1"
  shift
  local response

  if ! response="$(curl -sS -A "$USER_AGENT" "$@" 2>&1)"; then
    printf -v "$__var_name" '%s' "$response"
    return 1
  fi

  printf -v "$__var_name" '%s' "$response"
  return 0
}

echo "Smoke test date: $(date -u '+%Y-%m-%dT%H:%M:%SZ')"
echo

# ============================================================
# PullPush API
# ============================================================

# --- 1. PullPush submission search ---

if fetch_capture pp_sub_response 'https://api.pullpush.io/reddit/search/submission/?q=test&subreddit=python&size=2'; then
  if [[ "$pp_sub_response" == *'"data"'* && "$pp_sub_response" == *'"title"'* ]]; then
    mark_pass "PullPush submissions" "returned data with titles"
  elif [[ "$pp_sub_response" == *'"data":[]'* || "$pp_sub_response" == *'"data": []'* ]]; then
    mark_warn "PullPush submissions" "returned empty data array"
  else
    mark_fail "PullPush submissions" "unexpected response structure"
  fi
else
  mark_fail "PullPush submissions" "curl failed: $pp_sub_response"
fi

sleep "$SLEEP_SECONDS"

# --- 2. PullPush comment search ---

if fetch_capture pp_com_response 'https://api.pullpush.io/reddit/search/comment/?q=best+practice&subreddit=python&size=2'; then
  if [[ "$pp_com_response" == *'"data"'* && "$pp_com_response" == *'"body"'* ]]; then
    mark_pass "PullPush comments" "returned data with comment bodies"
  elif [[ "$pp_com_response" == *'"data":[]'* || "$pp_com_response" == *'"data": []'* ]]; then
    mark_warn "PullPush comments" "returned empty data array"
  else
    mark_fail "PullPush comments" "unexpected response structure"
  fi
else
  mark_fail "PullPush comments" "curl failed: $pp_com_response"
fi

sleep "$SLEEP_SECONDS"

# --- 3. PullPush sort by score ---

if fetch_capture pp_score_response 'https://api.pullpush.io/reddit/search/submission/?q=python&sort_type=score&sort=desc&size=2'; then
  if [[ "$pp_score_response" == *'"data"'* && "$pp_score_response" == *'"score"'* ]]; then
    mark_pass "PullPush sort-by-score" "returned data with scores"
  else
    mark_fail "PullPush sort-by-score" "unexpected response structure"
  fi
else
  mark_fail "PullPush sort-by-score" "curl failed: $pp_score_response"
fi

sleep "$SLEEP_SECONDS"

# ============================================================
# Arctic Shift API
# ============================================================

# --- 4. Arctic Shift post search ---

if fetch_capture as_post_response 'https://arctic-shift.photon-reddit.com/api/posts/search?query=test&subreddit=python&limit=2'; then
  if [[ "$as_post_response" == *'"data"'* && "$as_post_response" == *'"title"'* ]]; then
    mark_pass "Arctic Shift posts" "returned data with titles"
  elif [[ "$as_post_response" == *'"data":[]'* || "$as_post_response" == *'"data": []'* ]]; then
    mark_warn "Arctic Shift posts" "returned empty data array"
  else
    mark_fail "Arctic Shift posts" "unexpected response structure"
  fi
else
  mark_fail "Arctic Shift posts" "curl failed: $as_post_response"
fi

sleep "$SLEEP_SECONDS"

# --- 5. Arctic Shift comment tree ---
# Extract a post ID from the previous response for a reliable test

post_id=""
if command -v python3 &>/dev/null; then
  post_id="$(echo "$as_post_response" | python3 -c "
import sys, json
d = json.load(sys.stdin)
items = d.get('data', [])
if items:
    print(items[0]['id'])
" 2>/dev/null || true)"
fi

if [[ -z "$post_id" ]]; then
  # Fallback to a known post ID
  post_id="1kpfnrc"
fi

if fetch_capture as_tree_response "https://arctic-shift.photon-reddit.com/api/comments/tree?link_id=${post_id}&limit=5"; then
  if [[ "$as_tree_response" == *'"data"'* ]]; then
    if [[ "$as_tree_response" == *'"kind"'* && "$as_tree_response" == *'"t1"'* ]]; then
      mark_pass "Arctic Shift tree" "returned comment tree with t1 nodes"
    elif [[ "$as_tree_response" == *'"data":[]'* || "$as_tree_response" == *'"data": []'* ]]; then
      mark_warn "Arctic Shift tree" "returned empty tree (post may have no comments)"
    else
      mark_pass "Arctic Shift tree" "returned data structure"
    fi
  else
    mark_fail "Arctic Shift tree" "unexpected response structure"
  fi
else
  mark_fail "Arctic Shift tree" "curl failed: $as_tree_response"
fi

sleep "$SLEEP_SECONDS"

# --- 6. Arctic Shift subreddit search ---

if fetch_capture as_sub_response 'https://arctic-shift.photon-reddit.com/api/subreddits/search?subreddit=python&fields=display_name,subscribers,public_description'; then
  if [[ "$as_sub_response" == *'"data"'* && "$as_sub_response" == *'"subscribers"'* ]]; then
    mark_pass "Arctic Shift subreddit" "returned subreddit metadata"
  elif [[ "$as_sub_response" == *'"data":[]'* || "$as_sub_response" == *'"data": []'* ]]; then
    mark_warn "Arctic Shift subreddit" "returned empty data"
  else
    mark_fail "Arctic Shift subreddit" "unexpected response structure"
  fi
else
  mark_fail "Arctic Shift subreddit" "curl failed: $as_sub_response"
fi

sleep "$SLEEP_SECONDS"

# --- 7. Arctic Shift comment search ---

if fetch_capture as_com_response 'https://arctic-shift.photon-reddit.com/api/comments/search?body=best+practice&subreddit=python&limit=2'; then
  if [[ "$as_com_response" == *'"data"'* && "$as_com_response" == *'"body"'* ]]; then
    mark_pass "Arctic Shift comments" "returned comment data"
  elif [[ "$as_com_response" == *'"data":[]'* || "$as_com_response" == *'"data": []'* ]]; then
    mark_warn "Arctic Shift comments" "returned empty data array"
  else
    mark_fail "Arctic Shift comments" "unexpected response structure"
  fi
else
  mark_fail "Arctic Shift comments" "curl failed: $as_com_response"
fi

echo
echo "Summary: pass=${pass_count} warn=${warn_count} fail=${fail_count}"

if [[ "$fail_count" -gt 0 ]]; then
  exit 1
fi
