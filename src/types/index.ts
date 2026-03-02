// 新闻项
export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  url: string;
  publishedAt: string;
  category: string;
  tags: string[];
  author?: string;
  imageUrl?: string;
}

// 收藏项（扩展新闻项）
export interface FavoriteItem extends NewsItem {
  favoritedAt: string;
  folderId: string;
  notes?: string;
}

// 文件夹
export interface Folder {
  id: string;
  name: string;
  color?: string;
  icon?: string;
  createdAt: string;
  updatedAt: string;
  itemCount: number;
}

// 时间轴事件
export interface TimelineEvent {
  id: string;
  companyId: string;
  title: string;
  description: string;
  date: string;
  type: 'product' | 'acquisition' | 'investment' | 'partnership' | 'milestone';
  significance: 'low' | 'medium' | 'high';
  links?: Array<{
    title: string;
    url: string;
  }>;
}

// 公司
export interface Company {
  id: string;
  name: string;
  logoUrl?: string;
  description: string;
  founded: string;
  headquarters: string;
  category: string;
}

// 应用状态
export interface AppState {
  news: {
    items: NewsItem[];
    loading: boolean;
    error: string | null;
  };
  favorites: {
    folders: Folder[];
    favorites: FavoriteItem[];
  };
  timeline: {
    companies: Company[];
    events: TimelineEvent[];
    selectedCompanyId: string | null;
  };
}