#!/bin/bash
# 一键推 GitHub + 部署 Vercel（需先完成 gh 登录）
set -euo pipefail

export PATH="$HOME/.local/node/bin:$HOME/.local/gh:$PATH"
export HTTP_PROXY="${HTTP_PROXY:-http://127.0.0.1:7897}"
export HTTPS_PROXY="${HTTPS_PROXY:-http://127.0.0.1:7897}"

cd "$(dirname "$0")/.."

if ! gh auth status >/dev/null 2>&1; then
  echo "请先登录 GitHub："
  gh auth login
fi

if ! git remote get-url origin >/dev/null 2>&1; then
  gh repo create my-first-app --public --source=. --remote=origin --push
else
  git push -u origin main
fi

echo ""
echo "部署到 Vercel（浏览器授权）："
npx vercel --prod
