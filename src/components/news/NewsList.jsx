import React from 'react';
import NewsCard from './NewsCard';
import { useFavorites } from '../../hooks/useFavorites';

const NewsList = ({ news }) => {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  const handleToggleFavorite = (newsId, isFavorite, folderId = 'uncategorized') => {
    if (isFavorite) {
      // 添加到收藏
      const newsItem = news.find(item => item.id === newsId);
      if (newsItem) {
        addFavorite(newsItem, folderId);
      }
    } else {
      // 从收藏移除
      removeFavorite(newsId);
    }
  };

  if (!news || news.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="text-gray-400 mb-4">暂无新闻</div>
        <p className="text-gray-500">稍后刷新试试</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 text-gray-600">
        共 {news.length} 条新闻
      </div>
      <div>
        {news.map((item) => (
          <NewsCard
            key={item.id}
            news={item}
            onToggleFavorite={handleToggleFavorite}
            isFavorite={isFavorite(item.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default NewsList;