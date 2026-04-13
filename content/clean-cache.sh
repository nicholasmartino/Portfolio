#!/usr/bin/env bash

set -e

echo "🧼 Starting cache cleanup..."

# -------------------------
# Homebrew
# -------------------------
if command -v brew &>/dev/null; then
  echo "🍺 Cleaning Homebrew cache..."
  brew cleanup -s
  brew cache clean || true
  rm -rf "$(brew --cache)"/*
fi

# -------------------------
# Bun
# -------------------------
if command -v bun &>/dev/null; then
  echo "🥖 Cleaning Bun cache..."
  rm -rf "$HOME/Library/Caches/bun" 2>/dev/null || true
  rm -rf "$HOME/.bun/install/cache" 2>/dev/null || true
fi

# -------------------------
# npm
# -------------------------
if command -v npm &>/dev/null; then
  echo "📦 Cleaning npm cache..."
  npm cache verify
  npm cache clean --force
  rm -rf "$HOME/.npm" 2>/dev/null || true
fi

# -------------------------
# pip
# -------------------------
if command -v pip &>/dev/null; then
  echo "🐍 Cleaning pip cache..."
  pip cache purge || true
  rm -rf "$HOME/Library/Caches/pip" 2>/dev/null || true
fi

# -------------------------
# Docker
# -------------------------
if command -v docker &>/dev/null; then
  echo "🐳 Cleaning Docker cache..."

  # Safe prune (removes unused build cache, networks, dangling images)
  docker system prune -f

  # More aggressive (UNCOMMENT if you really want full cleanup):
  # docker system prune -a -f --volumes
fi

# -------------------------
# Playwright
# -------------------------
echo "🎭 Cleaning Playwright cache..."
rm -rf "$HOME/Library/Caches/ms-playwright" 2>/dev/null || true
rm -rf "$HOME/.cache/ms-playwright" 2>/dev/null || true

echo "✅ Done! All selected caches cleaned."