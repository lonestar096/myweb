import React, { useState } from 'react';
import { FolderPlus, Folder, Star, Trash2, Edit2, ExternalLink } from 'lucide-react';
import { useFavorites } from '../hooks/useFavorites';

const FavoritesPage = () => {
  const { folders, favorites, addFolder, updateFolder, deleteFolder, moveFavorite } = useFavorites();

  const [newFolderName, setNewFolderName] = useState('');
  const [editingFolderId, setEditingFolderId] = useState(null);
  const [editFolderName, setEditFolderName] = useState('');

  const handleCreateFolder = () => {
    if (!newFolderName.trim()) return;
    addFolder(newFolderName);
    setNewFolderName('');
  };

  const handleDeleteFolder = (folderId) => {
    if (folderId === 'uncategorized') {
      alert('不能删除默认文件夹');
      return;
    }

    if (window.confirm(`确定要删除文件夹"${folders.find(f => f.id === folderId)?.name}"吗？`)) {
      try {
        deleteFolder(folderId);
      } catch (error) {
        alert(error.message);
      }
    }
  };

  const startEditFolder = (folder) => {
    setEditingFolderId(folder.id);
    setEditFolderName(folder.name);
  };

  const saveEditFolder = (folderId) => {
    if (!editFolderName.trim()) return;
    updateFolder(folderId, { name: editFolderName });
    setEditingFolderId(null);
  };

  const getFavoritesByFolder = (folderId) => {
    return favorites.filter(fav => fav.folderId === folderId);
  };

  const handleOpenLink = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">收藏夹</h1>
        <p className="text-gray-600 mt-2">管理您收藏的AI新闻</p>
      </div>

      {/* 新建文件夹 */}
      <div className="card p-6 mb-8">
        <div className="flex items-center space-x-4">
          <FolderPlus className="w-6 h-6 text-gray-400" />
          <input
            type="text"
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            placeholder="输入新文件夹名称..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            onKeyPress={(e) => e.key === 'Enter' && handleCreateFolder()}
          />
          <button
            onClick={handleCreateFolder}
            className="btn-primary"
          >
            新建文件夹
          </button>
        </div>
      </div>

      {/* 文件夹列表 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {folders.map((folder) => (
          <div key={folder.id} className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: folder.color + '20' }}
                >
                  <Folder
                    className="w-5 h-5"
                    style={{ color: folder.color }}
                  />
                </div>
                <div>
                  {editingFolderId === folder.id ? (
                    <input
                      type="text"
                      value={editFolderName}
                      onChange={(e) => setEditFolderName(e.target.value)}
                      onBlur={() => saveEditFolder(folder.id)}
                      onKeyPress={(e) => e.key === 'Enter' && saveEditFolder(folder.id)}
                      className="font-semibold text-gray-900 border-b border-gray-300 focus:outline-none focus:border-primary"
                      autoFocus
                    />
                  ) : (
                    <h3 className="font-semibold text-gray-900">{folder.name}</h3>
                  )}
                  <p className="text-sm text-gray-500">{folder.itemCount} 个项目</p>
                </div>
              </div>

              <div className="flex space-x-2">
                {folder.id !== 'uncategorized' && (
                  <>
                    <button
                      onClick={() => startEditFolder(folder)}
                      className="p-1 hover:bg-gray-100 rounded"
                      aria-label="编辑"
                    >
                      <Edit2 className="w-4 h-4 text-gray-500" />
                    </button>
                    <button
                      onClick={() => handleDeleteFolder(folder.id)}
                      className="p-1 hover:bg-gray-100 rounded"
                      aria-label="删除"
                    >
                      <Trash2 className="w-4 h-4 text-gray-500" />
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="space-y-2">
              {getFavoritesByFolder(folder.id).slice(0, 3).map((fav) => (
                <div
                  key={fav.id}
                  className="flex items-center justify-between p-2 hover:bg-gray-50 rounded"
                >
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-secondary" />
                    <span className="text-sm text-gray-700 truncate">{fav.title}</span>
                  </div>
                  <span className="text-xs text-gray-500">
                    {new Date(fav.favoritedAt).toLocaleDateString('zh-CN')}
                  </span>
                </div>
              ))}
            </div>

            {getFavoritesByFolder(folder.id).length > 3 && (
              <div className="mt-3 pt-3 border-t border-gray-200">
                <button className="w-full text-center text-sm text-primary hover:text-primary/80">
                  查看全部 {getFavoritesByFolder(folder.id).length} 项
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* 全部收藏列表 */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">全部收藏</h2>
        {favorites.length === 0 ? (
          <div className="text-center py-8">
            <Star className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">暂无收藏</p>
            <p className="text-gray-400 text-sm mt-1">在新闻页点击⭐按钮收藏新闻</p>
          </div>
        ) : (
          <div className="space-y-3">
            {favorites.map((fav) => (
              <div
                key={fav.id}
                className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <Star className="w-5 h-5 text-secondary" />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-gray-900 truncate">{fav.title}</div>
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                      <span>{folders.find(f => f.id === fav.folderId)?.name || '未分类'}</span>
                      <span>收藏于 {new Date(fav.favoritedAt).toLocaleDateString('zh-CN')}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handleOpenLink(fav.url)}
                  className="text-gray-400 hover:text-gray-600 flex-shrink-0 ml-2"
                  aria-label="打开链接"
                >
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;