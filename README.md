# my-first-app

第一个 vibe coding 练习项目：习惯打卡 Web 应用。

## 目标

用 Next.js 快速迭代，完成「添加习惯 → 列表展示 → 标记完成」的完整用户流程。

## 本地运行

```bash
npm install
npm run dev
```

浏览器打开 [http://localhost:3000](http://localhost:3000)

## 部署（GitHub + Vercel）

首次部署需在终端运行（会打开浏览器登录）：

```bash
bash ~/Projects/my-first-app/scripts/deploy.sh
```

或分步：

```bash
gh auth login          # 登录 GitHub
gh repo create my-first-app --public --source=. --remote=origin --push
npx vercel --prod      # 登录 Vercel 并部署
```

## 当前里程碑

- [x] 项目初始化 + Next.js
- [x] 习惯打卡 MVP（localStorage）
- [ ] 推 GitHub + Vercel 公开链接（需运行 deploy 脚本）

## 技术栈

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
