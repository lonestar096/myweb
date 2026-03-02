import React, { useState } from 'react';
import { Star, ExternalLink, Clock, Folder } from 'lucide-react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

const NewsCard = ({ news, onToggleFavorite, isFavorite = false }) => {
  const [showFolderSelect, setShowFolderSelect] = useState(false);
  const [selectedFolderId, setSelectedFolderId] = useState('uncategorized');

  const handleStarClick = (e) => {
    e.stopPropagation();
    if (isFavorite) {
      onToggleFavorite?.(news.id, false);
    } else {
      setShowFolderSelect(true);
    }
  };

  const handleFolderSelect = (folderId) => {
    setSelectedFolderId(folderId);
    setShowFolderSelect(false);
    onToggleFavorite?.(news.id, true, folderId);
  };

  const handleCardClick = () => {
    window.open(news.url, '_blank', 'noopener,noreferrer');
  };

  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), 'yyyy-MM-dd HH:mm', { locale: zhCN });
    } catch {
      return dateString;
    }
  };

  return (
    <div className="card p-6 mb-4 cursor-pointer hover:shadow-card-hover" onClick={handleCardClick}>
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">{news.title}</h3>
          <p className="text-gray-600 mb-4 line-clamp-2">{news.summary}</p>

          <div className="flex flex-wrap gap-2 mb-4">
            {news.tags?.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                <span>{formatDate(news.publishedAt)}</span>
              </div>
              <div className="flex items-center">
                <Folder className="w-4 h-4 mr-1" />
                <span>{news.category}</span>
              </div>
              <span className="font-medium">{news.source}</span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleStarClick}
                className={`star-button ${isFavorite ? 'active' : ''}`}
                aria-label={isFavorite ? '取消收藏' : '收藏'}
              >
                <Star className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
              </button>
              <ExternalLink className="w-5 h-5 text-gray-400" />
            </div>
          </div>
        </div>

        {news.imageUrl && (
          <div className="hidden md:block ml-6 flex-shrink-0">
            <div className="w-32 h-32 bg-gray-200 rounded-lg overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                <span className="text-gray-400 font-medium">AI</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 文件夹选择浮层 */}
      {showFolderSelect && (
        <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
          <div className="p-2">
            <div className="px-2 py-1 text-sm font-medium text-gray-700">选择收藏夹</div>
            <div className="border-t border-gray-200 mt-1 pt-1">
              <button
                onClick={() => handleFolderSelect('uncategorized')}
                className="w-full text-left px-2 py-2 text-sm hover:bg-gray-100 rounded"
              >
                未分类
              </button>
              <button
                onClick={() => handleFolderSelect('models')}
                className="w-full text-left px-2 py-2 text-sm hover:bg-gray-100 rounded"
              >
                大模型
              </button>
              <button
                onClick={() => handleFolderSelect('chips')}
                className="w-full text-left px-2 py-2 text-sm hover:bg-gray-100 rounded"
              >
                AI芯片
              </button>
              <button
                onClick={() => handleFolderSelect('multimodal')}
                className="w-full text-left px-2 py-2 text-sm hover:bg-gray-100 rounded"
              >
                多模态
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsCard;