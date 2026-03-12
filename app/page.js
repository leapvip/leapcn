'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [dates, setDates] = useState([]);
  const [showArchive, setShowArchive] = useState(false);

  useEffect(() => {
    fetchNews();
    fetchDates();
  }, [category]);

  async function fetchNews() {
    setLoading(true);
    const params = new URLSearchParams();
    if (category !== 'all') params.set('category', category);
    if (search) params.set('search', search);
    
    const res = await fetch(`/api/news?${params}`);
    const data = await res.json();
    setNews(data);
    setLoading(false);
  }

  async function fetchDates() {
    const res = await fetch('/api/dates');
    const data = await res.json();
    setDates(data);
  }

  async function handleSearch(e) {
    e.preventDefault();
    fetchNews();
  }

  const categories = [
    { id: 'all', name: '全部', emoji: '📰' },
    { id: 'AI', name: 'AI', emoji: '🤖' },
    { id: '跨境电商', name: '跨境电商', emoji: '🌍' },
    { id: '产品创业', name: '产品创业', emoji: '🚀' }
  ];

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '16px' }}>
      {/* Header */}
      <header style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '24px', margin: '0 0 16px 0' }}>📰 每日热点日报</h1>
        
        {/* Search */}
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          <input
            type="text"
            placeholder="搜索新闻..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: 1,
              padding: '10px 14px',
              border: '1px solid #ddd',
              borderRadius: '8px',
              fontSize: '16px'
            }}
          />
          <button
            type="submit"
            style={{
              padding: '10px 20px',
              background: '#0070f3',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              cursor: 'pointer'
            }}
          >
            搜索
          </button>
        </form>

        {/* Categories */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              style={{
                padding: '8px 16px',
                background: category === cat.id ? '#0070f3' : '#f5f5f5',
                color: category === cat.id ? 'white' : '#333',
                border: 'none',
                borderRadius: '20px',
                fontSize: '14px',
                cursor: 'pointer'
              }}
            >
              {cat.emoji} {cat.name}
            </button>
          ))}
          <button
            onClick={() => setShowArchive(!showArchive)}
            style={{
              padding: '8px 16px',
              background: '#f5f5f5',
              border: 'none',
              borderRadius: '20px',
              fontSize: '14px',
              cursor: 'pointer'
            }}
          >
            📁 归档
          </button>
        </div>

        {/* Archive Panel */}
        {showArchive && (
          <div style={{
            background: '#f9f9f9',
            padding: '16px',
            borderRadius: '8px',
            marginBottom: '16px'
          }}>
            <h3 style={{ margin: '0 0 12px 0', fontSize: '16px' }}>按日期查看</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {dates.map((d) => (
                <a
                  key={d.date}
                  href={`/archive/${d.date}`}
                  style={{
                    padding: '6px 12px',
                    background: 'white',
                    borderRadius: '6px',
                    fontSize: '13px',
                    textDecoration: 'none',
                    color: '#333',
                    border: '1px solid #ddd'
                  }}
                >
                  {d.date} ({d.count})
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* News List */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          加载中...
        </div>
      ) : news.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          暂无新闻
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {news.map((item) => (
            <article
              key={item.id}
              style={{
                background: 'white',
                border: '1px solid #eee',
                borderRadius: '12px',
                padding: '16px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
              }}
            >
              <div style={{ marginBottom: '8px' }}>
                <span style={{
                  fontSize: '12px',
                  padding: '4px 8px',
                  background: getCategoryColor(item.category),
                  color: 'white',
                  borderRadius: '4px'
                }}>
                  {item.category}
                </span>
                <span style={{ fontSize: '12px', color: '#999', marginLeft: '8px' }}>
                  {item.source}
                </span>
              </div>
              <h2 style={{ margin: '0 0 8px 0', fontSize: '16px', lineHeight: '1.4' }}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#333', textDecoration: 'none' }}
                >
                  {item.title}
                </a>
              </h2>
              {item.summary && (
                <p style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#666' }}>
                  {item.summary.slice(0, 120)}...
                </p>
              )}
              <div style={{ fontSize: '12px', color: '#999' }}>
                {new Date(item.published_at).toLocaleString('zh-CN')}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

function getCategoryColor(category) {
  switch (category) {
    case 'AI': return '#0070f3';
    case '跨境电商': return '#00b96b';
    case '产品创业': return '#f5a623';
    default: return '#666';
  }
}
