const { initDB, insertNews } = require('../lib/db');

async function fetchAll() {
  console.log('🚀 开始抓取新闻...\n');

  let total = 0;
  let inserted = 0;

  // ========== AI 新闻 ==========
  console.log('📁 分类：AI');
  try {
    const fetch = (await import('node-fetch')).default;
    const res = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json');
    const ids = await res.json();
    
    for (const id of ids.slice(0, 20)) {
      const itemRes = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`);
      const item = await itemRes.json();
      if (item && item.url && item.title) {
        total++;
        if (insertNews({
          title: item.title,
          url: item.url,
          category: 'AI',
          source: 'Hacker News',
          published_at: new Date(item.time * 1000).toISOString()
        })) {
          inserted++;
          console.log(`  ✅ ${item.title.slice(0, 40)}...`);
        }
      }
    }
  } catch (err) {
    console.error('Hacker News 失败:', err.message);
  }

  // ========== 跨境电商 ==========
  console.log('\n📁 分类：跨境电商');
  
  // 雨果网 RSS
  try {
    const fetch = (await import('node-fetch')).default;
    const res = await fetch('https://www.cifnews.com/rss');
    if (res.ok) {
      const xml = await res.text();
      const items = xml.match(/<item>[\s\S]*?<\/item>/g) || [];
      
      for (const item of items.slice(0, 15)) {
        const title = item.match(/<title>([\s\S]*?)<\/title>/)?.[1];
        const link = item.match(/<link>([\s\S]*?)<\/link>/)?.[1];
        const pubDate = item.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1];
        
        if (title && link) {
          total++;
          if (insertNews({
            title: title.trim(),
            url: link,
            category: '跨境电商',
            source: '雨果网',
            published_at: new Date(pubDate).toISOString()
          })) {
            inserted++;
            console.log(`  ✅ ${title.trim().slice(0, 40)}...`);
          }
        }
      }
    }
  } catch (err) {
    console.error('雨果网 RSS 失败:', err.message);
  }

  // AMZ123 RSS
  try {
    const fetch = (await import('node-fetch')).default;
    const res = await fetch('https://www.amz123.com/rss.xml');
    if (res.ok) {
      const xml = await res.text();
      const items = xml.match(/<item>[\s\S]*?<\/item>/g) || [];
      
      for (const item of items.slice(0, 10)) {
        const title = item.match(/<title>([\s\S]*?)<\/title>/)?.[1];
        const link = item.match(/<link>([\s\S]*?)<\/link>/)?.[1];
        const pubDate = item.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1];
        
        if (title && link) {
          total++;
          if (insertNews({
            title: title.trim(),
            url: link,
            category: '跨境电商',
            source: 'AMZ123',
            published_at: new Date(pubDate).toISOString()
          })) {
            inserted++;
            console.log(`  ✅ ${title.trim().slice(0, 40)}...`);
          }
        }
      }
    }
  } catch (err) {
    console.log('AMZ123 RSS 不可用');
  }

  // 跨境知道
  try {
    const fetch = (await import('node-fetch')).default;
    const res = await fetch('https://www.ikjzd.com/rss');
    if (res.ok) {
      const xml = await res.text();
      const items = xml.match(/<item>[\s\S]*?<\/item>/g) || [];
      
      for (const item of items.slice(0, 10)) {
        const title = item.match(/<title>([\s\S]*?)<\/title>/)?.[1];
        const link = item.match(/<link>([\s\S]*?)<\/link>/)?.[1];
        
        if (title && link) {
          total++;
          if (insertNews({
            title: title.trim(),
            url: link,
            category: '跨境电商',
            source: '跨境知道',
            published_at: new Date().toISOString()
          })) {
            inserted++;
            console.log(`  ✅ ${title.trim().slice(0, 40)}...`);
          }
        }
      }
    }
  } catch (err) {
    console.log('跨境知道 RSS 不可用');
  }

  // ========== 产品创业 ==========
  console.log('\n📁 分类：产品创业');
  
  // Product Hunt RSS
  try {
    const fetch = (await import('node-fetch')).default;
    const res = await fetch('https://www.producthunt.com/feed');
    if (res.ok) {
      const xml = await res.text();
      const items = xml.match(/<item>[\s\S]*?<\/item>/g) || [];
      
      for (const item of items.slice(0, 15)) {
        const title = item.match(/<title>([\s\S]*?)<\/title>/)?.[1];
        const link = item.match(/<link>([\s\S]*?)<\/link>/)?.[1];
        const pubDate = item.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1];
        
        if (title && link && !title.includes('Product Hunt')) {
          total++;
          if (insertNews({
            title: title.trim(),
            url: link,
            category: '产品创业',
            source: 'Product Hunt',
            published_at: new Date(pubDate).toISOString()
          })) {
            inserted++;
            console.log(`  ✅ ${title.trim().slice(0, 40)}...`);
          }
        }
      }
    }
  } catch (err) {
    console.error('Product Hunt RSS 失败:', err.message);
  }

  // 36Kr RSS (替代源)
  try {
    const fetch = (await import('node-fetch')).default;
    const res = await fetch('https://36kr.com/feed');
    if (res.ok) {
      const xml = await res.text();
      const items = xml.match(/<item>[\s\S]*?<\/item>/g) || [];
      
      for (const item of items.slice(0, 15)) {
        const title = item.match(/<title>([\s\S]*?)<\/title>/)?.[1];
        const link = item.match(/<link>([\s\S]*?)<\/link>/)?.[1];
        const pubDate = item.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1];
        
        if (title && link) {
          total++;
          if (insertNews({
            title: title.trim(),
            url: link,
            category: '产品创业',
            source: '36Kr',
            published_at: new Date(pubDate).toISOString()
          })) {
            inserted++;
            console.log(`  ✅ ${title.trim().slice(0, 40)}...`);
          }
        }
      }
    }
  } catch (err) {
    console.log('36Kr RSS 不可用');
  }

  // Indie Hackers
  try {
    const fetch = (await import('node-fetch')).default;
    const res = await fetch('https://www.indiehackers.com/rss');
    if (res.ok) {
      const xml = await res.text();
      const items = xml.match(/<item>[\s\S]*?<\/item>/g) || [];
      
      for (const item of items.slice(0, 10)) {
        const title = item.match(/<title>([\s\S]*?)<\/title>/)?.[1];
        const link = item.match(/<link>([\s\S]*?)<\/link>/)?.[1];
        
        if (title && link) {
          total++;
          if (insertNews({
            title: title.trim(),
            url: link,
            category: '产品创业',
            source: 'Indie Hackers',
            published_at: new Date().toISOString()
          })) {
            inserted++;
            console.log(`  ✅ ${title.trim().slice(0, 40)}...`);
          }
        }
      }
    }
  } catch (err) {
    console.log('Indie Hackers RSS 不可用');
  }

  console.log(`\n📊 完成！共 ${total} 条，新增 ${inserted} 条`);
}

// 初始化数据库并抓取
initDB();
fetchAll().catch(console.error);
