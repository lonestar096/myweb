import { Folder } from '../types';

// 导航项
export const NAV_ITEMS = [
  { id: 'home', label: 'AI Daily', path: '/' },
  { id: 'news', label: '新闻', path: '/news' },
  { id: 'favorites', label: '收藏夹', path: '/favorites' },
  { id: 'timeline', label: '时间轴', path: '/timeline' },
];

// 公司分类
export const COMPANIES = [
  {
    id: 'openai',
    name: 'OpenAI',
    description: '人工智能研究实验室',
    founded: '2015-12-11',
    headquarters: '旧金山',
    category: 'AI研究',
    logoUrl: 'https://logo.clearbit.com/openai.com',
  },
  {
    id: 'google',
    name: 'Google',
    description: '科技巨头，AI研究和产品',
    founded: '1998-09-04',
    headquarters: '山景城',
    category: '科技巨头',
    logoUrl: 'https://logo.clearbit.com/google.com',
  },
  {
    id: 'baidu',
    name: '百度',
    description: '中国领先的AI公司',
    founded: '2000-01-01',
    headquarters: '北京',
    category: '国内巨头',
    logoUrl: 'https://logo.clearbit.com/baidu.com',
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    description: '软件巨头，AI集成',
    founded: '1975-04-04',
    headquarters: '雷德蒙德',
    category: '科技巨头',
    logoUrl: 'https://logo.clearbit.com/microsoft.com',
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    description: 'AI安全研究公司',
    founded: '2021-01-01',
    headquarters: '旧金山',
    category: 'AI研究',
    logoUrl: 'https://logo.clearbit.com/anthropic.com',
  },
];

// 新闻类别
export const NEWS_CATEGORIES = [
  '大模型',
  'AI芯片',
  '多模态',
  '计算机视觉',
  '自然语言处理',
  '强化学习',
  '伦理安全',
  '产业动态',
  '国内动态',
  '国际动态',
];

// 默认文件夹
export const DEFAULT_FOLDER: Folder = {
  id: 'uncategorized',
  name: '未分类',
  color: '#9CA3AF',
  icon: 'folder',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  itemCount: 0,
};