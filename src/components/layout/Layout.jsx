import React from 'react';
import Header from './Header';

const Layout = ({ children, onSearch }) => {
  return (
    <div className="min-h-screen bg-background">
      <Header onSearch={onSearch} />
      <main className="container mx-auto px-4 py-6">
        {children}
      </main>
      <footer className="mt-12 py-6 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                  <span className="text-white font-bold text-xs">AI</span>
                </div>
                <span className="font-semibold text-gray-900">AI Daily</span>
              </div>
              <p className="mt-2 text-sm text-gray-600">
                人工智能行业新闻聚合器 · 追踪AI领域最新动态
              </p>
            </div>
            <div className="text-sm text-gray-500">
              <p>© {new Date().getFullYear()} AI Daily. All rights reserved.</p>
              <p className="mt-1">数据更新时间: 每日09:00/14:00/20:00</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;