import React, { useState, useEffect, useMemo } from 'react';
import { Search, Filter } from 'lucide-react';
import NewsList from '../components/news/NewsList';
import { NEWS_CATEGORIES } from '../utils/constants';

const NewsPage = () => {
  const [allNews, setAllNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('全部');

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      setLoading(true);
      const response = await fetch('/mock-data/news.json');
      const data = await response.json();
      setAllNews(data.items);
      setError(null);
    } catch (err) {
      setError('加载新闻失败，请稍后重试');
      console.error('Error fetching news:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    fetchNews();
  };

  // 过滤新闻
  const filteredNews = useMemo(() => {
    return allNews.filter((item) => {
      // 搜索过滤
      const matchesSearch = searchQuery === '' ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        item.source.toLowerCase().includes(searchQuery.toLowerCase());

      // 分类过滤
      const matchesCategory = selectedCategory === '全部' || item.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [allNews, searchQuery, selectedCategory]);

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="text-red-500 mb-4">{error}</div>
        <button
          onClick={fetchNews}
          className="btn-primary"
        >
          重试
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">AI新闻</h1>
          <p className="text-gray-600 mt-2">追踪人工智能领域最新动态</p>
        </div>
        <button
          onClick={handleRefresh}
          className="btn-primary flex items-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span>刷新新闻</span>
        </button>
      </div>

      {/* 搜索栏 */}
      <div className="card p-6 mb-6">
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索新闻标题、摘要、标签或来源..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-2 text-gray-500">
            <Filter className="w-5 h-5" />
            <span>筛选:</span>
          </div>
        </div>

        {/* 分类筛选 */}
        <div className="mt-4">
          <div className="flex space-x-2 overflow-x-auto pb-2">
            <button
              onClick={() => setSelectedCategory('全部')}
              className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-colors ${selectedCategory === '全部' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            >
              全部
            </button>
            {NEWS_CATEGORIES.slice(0, 8).map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-colors ${selectedCategory === category ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 结果统计 */}
      <div className="mb-4 flex items-center justify-between">
        <div className="text-gray-600">
          共 {filteredNews.length} 条新闻
          {searchQuery && <span>，搜索 "<span className="font-semibold">{searchQuery}</span>"</span>}
          {selectedCategory !== '全部' && <span>，分类 "<span className="font-semibold">{selectedCategory}</span>"</span>}
        </div>
        {filteredNews.length === 0 && !loading && (
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('全部');
            }}
            className="text-sm text-primary hover:text-primary/80"
          >
            清除筛选
          </button>
        )}
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : filteredNews.length === 0 ? (
        <div className="card p-12 text-center">
          <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">未找到相关新闻</h3>
          <p className="text-gray-600 mb-6">尝试不同的搜索词或筛选条件</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('全部');
            }}
            className="btn-primary"
          >
            显示全部新闻
          </button>
        </div>
      ) : (
        <NewsList news={filteredNews} />
      )}
    </div>
  );
};

export default NewsPage;