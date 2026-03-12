const fs = require('fs');
const path = require('path');

const dbPath = path.join(process.cwd(), 'data', 'news.json');

// 确保数据目录存在
function ensureDir() {
  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

// 读取数据
function readDB() {
  ensureDir();
  if (!fs.existsSync(dbPath)) {
    return { news: [] };
  }
  const content = fs.readFileSync(dbPath, 'utf-8');
  return JSON.parse(content);
}

// 写入数据
function writeDB(data) {
  ensureDir();
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

// 初始化数据库
function initDB() {
  ensureDir();
  if (!fs.existsSync(dbPath)) {
    writeDB({ news: [] });
  }
  console.log('✅ 数据库初始化完成');
}

// 插入新闻
function insertNews(item) {
  const data = readDB();
  const exists = data.news.some(n => n.url === item.url);
  if (exists) {
    return false;
  }
  const newItem = {
    id: Date.now() + Math.random(),
    ...item,
    created_at: new Date().toISOString()
  };
  data.news.unshift(newItem);
  writeDB(data);
  return true;
}

// 查询新闻
function getNews({ category, date, search, limit = 20, offset = 0 } = {}) {
  const data = readDB();
  let results = data.news;

  if (category && category !== 'all') {
    results = results.filter(n => n.category === category);
  }

  if (date) {
    results = results.filter(n => n.created_at.startsWith(date));
  }

  if (search) {
    const s = search.toLowerCase();
    results = results.filter(n => 
      n.title.toLowerCase().includes(s) || 
      (n.summary && n.summary.toLowerCase().includes(s))
    );
  }

  results = results.sort((a, b) => new Date(b.published_at || b.created_at) - new Date(a.published_at || a.created_at));
  
  return results.slice(offset, offset + limit);
}

// 获取所有日期
function getDates() {
  const data = readDB();
  const dateMap = {};
  
  data.news.forEach(n => {
    const date = n.created_at.slice(0, 10);
    dateMap[date] = (dateMap[date] || 0) + 1;
  });

  return Object.entries(dateMap)
    .map(([date, count]) => ({ date, count }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

// 获取分类统计
function getCategoryStats() {
  const data = readDB();
  const stats = {};
  data.news.forEach(n => {
    stats[n.category] = (stats[n.category] || 0) + 1;
  });
  return Object.entries(stats).map(([category, count]) => ({ category, count }));
}

module.exports = { initDB, insertNews, getNews, getDates, getCategoryStats };
