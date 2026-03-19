#!/usr/bin/env bash
# sync-profile.sh
# Copies Lumen's profile and knowledge files from ~/.claude (source of truth)
# into the lumen repo for GitHub sharing. No work happens in the repo.

set -e

REPO="$HOME/Documents/Development/lumen"
SOURCE_PROFILE="$HOME/.claude/agents/profiles/lumen.yaml"
SOURCE_KNOWLEDGE="$HOME/.claude/agents/knowledge/lumen"

DEST_PROFILE="$REPO/agents/profiles/lumen.yaml"
DEST_KNOWLEDGE="$REPO/agents/knowledge/lumen"

# Ensure destination dirs exist
mkdir -p "$(dirname "$DEST_PROFILE")"
mkdir -p "$DEST_KNOWLEDGE"

# Copy files
cp "$SOURCE_PROFILE" "$DEST_PROFILE"
cp "$SOURCE_KNOWLEDGE/LEARNINGS.md" "$DEST_KNOWLEDGE/LEARNINGS.md"
cp "$SOURCE_KNOWLEDGE/RESEARCH.md" "$DEST_KNOWLEDGE/RESEARCH.md"

# Commit and push if there are changes
cd "$REPO"
if git diff --quiet && git diff --staged --quiet; then
  echo "No changes to sync."
  exit 0
fi

git add agents/
git commit -m "sync: Lumen profile + knowledge update $(date +%Y-%m-%d)"
git push
echo "Synced and pushed."
