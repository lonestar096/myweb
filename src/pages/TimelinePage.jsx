import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronRight, Calendar, Building, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

const TimelinePage = () => {
  const [companies, setCompanies] = useState([]);
  const [events, setEvents] = useState([]);
  const [expandedCompanies, setExpandedCompanies] = useState(['openai', 'google']);
  const [selectedCompany, setSelectedCompany] = useState(null);

  useEffect(() => {
    // 加载模拟数据
    const loadData = async () => {
      try {
        const companiesRes = await fetch('/mock-data/companies.json');
        const companiesData = await companiesRes.json();
        setCompanies(companiesData.companies);

        const eventsRes = await fetch('/mock-data/timeline.json');
        const eventsData = await eventsRes.json();
        setEvents(eventsData.events);
      } catch (error) {
        console.error('Error loading timeline data:', error);
      }
    };

    loadData();
  }, []);

  const toggleCompany = (companyId) => {
    setExpandedCompanies(prev =>
      prev.includes(companyId)
        ? prev.filter(id => id !== companyId)
        : [...prev, companyId]
    );
  };

  const getEventsByCompany = (companyId) => {
    return events
      .filter(event => event.companyId === companyId)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  };

  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), 'yyyy年MM月', { locale: zhCN });
    } catch {
      return dateString;
    }
  };

  const getSignificanceColor = (significance) => {
    switch (significance) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'product': return '🚀';
      case 'acquisition': return '💰';
      case 'investment': return '📈';
      case 'partnership': return '🤝';
      case 'milestone': return '🏆';
      default: return '📅';
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">AI发展时间轴</h1>
        <p className="text-gray-600 mt-2">追踪科技巨头的AI发展历程</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* 左侧公司列表 */}
        <div className="lg:w-1/3">
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">公司列表</h2>
            <div className="space-y-2">
              {companies.map((company) => {
                const companyEvents = getEventsByCompany(company.id);
                const isExpanded = expandedCompanies.includes(company.id);

                return (
                  <div key={company.id} className="border border-gray-200 rounded-lg">
                    <button
                      onClick={() => toggleCompany(company.id)}
                      className="w-full p-4 flex items-center justify-between hover:bg-gray-50 rounded-t-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center">
                          {company.logoUrl ? (
                            <img
                              src={company.logoUrl}
                              alt={company.name}
                              className="w-6 h-6 object-contain"
                            />
                          ) : (
                            <Building className="w-4 h-4 text-gray-500" />
                          )}
                        </div>
                        <div className="text-left">
                          <div className="font-medium text-gray-900">{company.name}</div>
                          <div className="text-xs text-gray-500">{companyEvents.length} 个事件</div>
                        </div>
                      </div>
                      {isExpanded ? (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="p-4 pt-0">
                        <div className="text-sm text-gray-600 mb-3">{company.description}</div>
                        <div className="text-xs text-gray-500 space-y-1">
                          <div>成立: {company.founded}</div>
                          <div>总部: {company.headquarters}</div>
                          <div>类别: {company.category}</div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 右侧时间轴 */}
        <div className="lg:w-2/3">
          <div className="card p-6">
            <div className="flex items-center space-x-2 mb-6">
              <TrendingUp className="w-6 h-6 text-primary" />
              <h2 className="text-xl font-semibold text-gray-900">时间轴</h2>
            </div>

            <div className="space-y-8">
              {expandedCompanies.map((companyId) => {
                const company = companies.find(c => c.id === companyId);
                const companyEvents = getEventsByCompany(companyId);

                if (!company || companyEvents.length === 0) return null;

                return (
                  <div key={companyId} className="border-l-2 border-primary pl-6 relative">
                    {/* 公司标题 */}
                    <div className="flex items-center space-x-3 mb-4 -ml-7">
                      <div className="w-12 h-12 bg-white border-2 border-primary rounded-full flex items-center justify-center">
                        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-sm">
                            {company.name.charAt(0)}
                          </span>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{company.name}</h3>
                        <p className="text-sm text-gray-600">{companyEvents.length} 个重要事件</p>
                      </div>
                    </div>

                    {/* 事件列表 */}
                    <div className="space-y-6">
                      {companyEvents.map((event) => (
                        <div key={event.id} className="relative">
                          <div className="absolute -left-8 top-3 w-4 h-4 bg-primary rounded-full border-4 border-white"></div>

                          <div className="card p-4 ml-2">
                            <div className="flex items-start justify-between">
                              <div>
                                <div className="flex items-center space-x-2 mb-2">
                                  <span className="text-lg">{getTypeIcon(event.type)}</span>
                                  <h4 className="font-semibold text-gray-900">{event.title}</h4>
                                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getSignificanceColor(event.significance)}`}>
                                    {event.significance === 'high' ? '重要' :
                                     event.significance === 'medium' ? '中等' : '一般'}
                                  </span>
                                </div>
                                <p className="text-gray-600 mb-3">{event.description}</p>
                                <div className="flex items-center space-x-4 text-sm text-gray-500">
                                  <div className="flex items-center">
                                    <Calendar className="w-4 h-4 mr-1" />
                                    <span>{formatDate(event.date)}</span>
                                  </div>
                                  <div className="flex items-center space-x-1">
                                    <span>类型: {event.type}</span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {event.links && event.links.length > 0 && (
                              <div className="mt-4 pt-4 border-t border-gray-200">
                                <div className="flex flex-wrap gap-2">
                                  {event.links.map((link, index) => (
                                    <a
                                      key={index}
                                      href={link.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm hover:bg-blue-100"
                                    >
                                      {link.title}
                                    </a>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}

              {expandedCompanies.length === 0 && (
                <div className="text-center py-12">
                  <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">请从左侧选择公司查看时间轴</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimelinePage;