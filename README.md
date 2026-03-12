# 每日热点日报 📰

自动抓取 AI、跨境电商、产品创业热点的日报网站。

## 功能

- ✅ 每日自动抓取热点
- ✅ 移动端友好界面
- ✅ 搜索功能
- ✅ 按日期/分类归档

## 本地运行

```bash
# 安装依赖
npm install

# 初始化数据库
npm run db:init

# 抓取新闻
npm run fetch

# 开发模式
npm run dev
```

访问 http://localhost:3000

## 部署

### Vercel

```bash
npm install -g vercel
vercel login
vercel --prod
```

### Railway

```bash
npm install -g @railway/cli
railway login
railway init
railway up
```

## 数据源

- **AI**: Hacker News
- **跨境电商**: 雨果网、AMZ123、跨境知道
- **产品创业**: 36Kr、Product Hunt、Indie Hackers

## 自动更新

配置 GitHub Actions 每天自动抓取：

```bash
git init
git add .
git commit -m "Initial commit"
git push -u origin main
```

然后在 GitHub 启用 Actions。
