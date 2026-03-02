import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { DEFAULT_FOLDER } from '../utils/constants';

export function useFavorites() {
  const [folders, setFolders] = useLocalStorage('ai-daily-folders', [
    { ...DEFAULT_FOLDER, itemCount: 0 },
    { id: 'models', name: '大模型', color: '#3B82F6', icon: 'brain', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), itemCount: 0 },
    { id: 'chips', name: 'AI芯片', color: '#10B981', icon: 'cpu', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), itemCount: 0 },
    { id: 'multimodal', name: '多模态', color: '#8B5CF6', icon: 'eye', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), itemCount: 0 },
  ]);

  const [favorites, setFavorites] = useLocalStorage('ai-daily-favorites', []);

  const addFavorite = useCallback((newsItem, folderId = 'uncategorized') => {
    const favoriteItem = {
      ...newsItem,
      favoritedAt: new Date().toISOString(),
      folderId,
    };

    setFavorites(prev => {
      // 避免重复收藏
      if (prev.some(item => item.id === newsItem.id)) {
        return prev;
      }
      return [...prev, favoriteItem];
    });

    // 更新文件夹计数
    setFolders(prev =>
      prev.map(folder =>
        folder.id === folderId
          ? { ...folder, itemCount: folder.itemCount + 1, updatedAt: new Date().toISOString() }
          : folder
      )
    );
  }, [setFavorites, setFolders]);

  const removeFavorite = useCallback((newsId) => {
    setFavorites(prev => {
      const removed = prev.find(item => item.id === newsId);
      if (!removed) return prev;

      // 更新文件夹计数
      setFolders(prevFolders =>
        prevFolders.map(folder =>
          folder.id === removed.folderId
            ? { ...folder, itemCount: Math.max(0, folder.itemCount - 1), updatedAt: new Date().toISOString() }
            : folder
        )
      );

      return prev.filter(item => item.id !== newsId);
    });
  }, [setFavorites, setFolders]);

  const isFavorite = useCallback((newsId) => {
    return favorites.some(item => item.id === newsId);
  }, [favorites]);

  const getFavorite = useCallback((newsId) => {
    return favorites.find(item => item.id === newsId);
  }, [favorites]);

  const moveFavorite = useCallback((newsId, newFolderId) => {
    setFavorites(prev => {
      const updated = prev.map(item => {
        if (item.id === newsId) {
          // 更新原文件夹计数
          setFolders(prevFolders =>
            prevFolders.map(folder =>
              folder.id === item.folderId
                ? { ...folder, itemCount: Math.max(0, folder.itemCount - 1), updatedAt: new Date().toISOString() }
                : folder
            )
          );

          // 更新新文件夹计数
          setFolders(prevFolders =>
            prevFolders.map(folder =>
              folder.id === newFolderId
                ? { ...folder, itemCount: folder.itemCount + 1, updatedAt: new Date().toISOString() }
                : folder
            )
          );

          return { ...item, folderId: newFolderId };
        }
        return item;
      });

      return updated;
    });
  }, [setFavorites, setFolders]);

  const addFolder = useCallback((folderName, color = '#6B7280') => {
    const newFolder = {
      id: `folder-${Date.now()}`,
      name: folderName,
      color,
      icon: 'folder',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      itemCount: 0,
    };

    setFolders(prev => [...prev, newFolder]);
    return newFolder;
  }, [setFolders]);

  const updateFolder = useCallback((folderId, updates) => {
    setFolders(prev =>
      prev.map(folder =>
        folder.id === folderId
          ? { ...folder, ...updates, updatedAt: new Date().toISOString() }
          : folder
      )
    );
  }, [setFolders]);

  const deleteFolder = useCallback((folderId) => {
    if (folderId === 'uncategorized') {
      throw new Error('Cannot delete default folder');
    }

    // 移动该文件夹中的收藏到未分类
    setFavorites(prev => {
      const movedFavorites = prev.map(fav =>
        fav.folderId === folderId ? { ...fav, folderId: 'uncategorized' } : fav
      );

      // 更新未分类文件夹计数
      const movedCount = prev.filter(fav => fav.folderId === folderId).length;
      if (movedCount > 0) {
        setFolders(prevFolders =>
          prevFolders.map(folder =>
            folder.id === 'uncategorized'
              ? { ...folder, itemCount: folder.itemCount + movedCount, updatedAt: new Date().toISOString() }
              : folder
          )
        );
      }

      return movedFavorites;
    });

    // 删除文件夹
    setFolders(prev => prev.filter(folder => folder.id !== folderId));
  }, [setFavorites, setFolders]);

  return {
    folders,
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
    getFavorite,
    moveFavorite,
    addFolder,
    updateFolder,
    deleteFolder,
  };
}