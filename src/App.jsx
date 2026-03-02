import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import NewsPage from './pages/NewsPage';
import FavoritesPage from './pages/FavoritesPage';
import TimelinePage from './pages/TimelinePage';
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query) => {
    setSearchQuery(query);
    // 在实际应用中，这里会触发搜索逻辑
    console.log('Search query:', query);
  };

  return (
    <Router>
      <Layout onSearch={handleSearch}>
        <Routes>
          <Route path="/" element={<Navigate to="/news" replace />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/timeline" element={<TimelinePage />} />
          {/* 搜索页面暂时重定向到新闻页 */}
          <Route path="/search" element={<Navigate to="/news" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;