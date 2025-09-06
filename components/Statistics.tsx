"use client";

import { NewsItem } from "../types";

interface StatisticsProps {
  news: NewsItem[];
}

export default function Statistics({ news }: StatisticsProps) {
  if (news.length === 0) return null;

  // Calculate statistics
  const totalNews = news.length;

  // Language distribution
  const languageStats = news.reduce((acc, item) => {
    const isPersian = /[\u0600-\u06FF]/.test(item.title);
    const lang = isPersian ? "فارسی" : "انگلیسی";
    acc[lang] = (acc[lang] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Source distribution
  const sourceStats = news.reduce((acc, item) => {
    acc[item.source] = (acc[item.source] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Top sources
  const topSources = Object.entries(sourceStats)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  // Recent news (last 24 hours)
  const now = new Date();
  const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const recentNews = news.filter((item) => {
    const publishedDate = new Date(item.publishedAt || 0);
    return publishedDate > oneDayAgo;
  }).length;

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
      <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">
        📊 آمار جستجو
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total News */}
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg
              className="w-8 h-8 text-blue-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M2 6a2 2 0 012-2h6l2 2h6a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
            </svg>
          </div>
          <div className="text-2xl font-bold text-gray-900">{totalNews}</div>
          <div className="text-sm text-gray-600">کل اخبار</div>
        </div>

        {/* Recent News */}
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg
              className="w-8 h-8 text-green-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div className="text-2xl font-bold text-gray-900">{recentNews}</div>
          <div className="text-sm text-gray-600">اخبار جدید (24 ساعت)</div>
        </div>

        {/* Language Distribution */}
        <div className="text-center">
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg
              className="w-8 h-8 text-purple-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M7 2a1 1 0 011 1v1h3a1 1 0 110 2H9.578a18.87 18.87 0 01-1.724 4.78c.29.354.596.696.914 1.026a1 1 0 11-1.44 1.389c-.188-.196-.373-.396-.554-.6a19.098 19.098 0 01-3.107 3.567 1 1 0 01-1.334-1.49 17.087 17.087 0 003.13-3.733 18.992 18.992 0 01-1.487-2.494 1 1 0 111.79-.89c.234.47.489.928.764 1.372.417-.934.752-1.913.997-2.927H3a1 1 0 110-2h3V3a1 1 0 011-1zm6 6a1 1 0 01.894.553l2.991 5.982a.869.869 0 01.02.037l.99 1.98a1 1 0 11-1.79.895L15.383 16h-4.764l-.724 1.447a1 1 0 11-1.788-.894l.99-1.98.019-.038 2.99-5.982A1 1 0 0113 8zm-1.382 6h2.764L13 11.236 11.618 14z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {Object.keys(languageStats).length}
          </div>
          <div className="text-sm text-gray-600">زبان‌ها</div>
        </div>

        {/* Sources */}
        <div className="text-center">
          <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg
              className="w-8 h-8 text-orange-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {Object.keys(sourceStats).length}
          </div>
          <div className="text-sm text-gray-600">منابع</div>
        </div>
      </div>

      {/* Language Distribution Chart */}
      <div className="mt-8">
        <h4 className="text-md font-semibold text-gray-900 mb-4">
          توزیع زبان‌ها
        </h4>
        <div className="space-y-3">
          {Object.entries(languageStats).map(([lang, count]) => {
            const percentage = ((count / totalNews) * 100).toFixed(1);
            return (
              <div key={lang} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div
                    className={`w-3 h-3 rounded-full mr-3 ${
                      lang === "فارسی" ? "bg-green-500" : "bg-blue-500"
                    }`}
                  ></div>
                  <span className="text-sm font-medium text-gray-700">
                    {lang}
                  </span>
                </div>
                <div className="flex items-center">
                  <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                    <div
                      className={`h-2 rounded-full ${
                        lang === "فارسی" ? "bg-green-500" : "bg-blue-500"
                      }`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 w-12 text-left">
                    {count} ({percentage}%)
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Top Sources */}
      <div className="mt-8">
        <h4 className="text-md font-semibold text-gray-900 mb-4">
          برترین منابع
        </h4>
        <div className="space-y-2">
          {topSources.map(([source, count], index) => {
            const percentage = ((count / totalNews) * 100).toFixed(1);
            return (
              <div key={source} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center mr-3 text-xs font-bold text-gray-600">
                    {index + 1}
                  </div>
                  <span className="text-sm font-medium text-gray-700 truncate">
                    {source}
                  </span>
                </div>
                <div className="flex items-center">
                  <div className="w-24 bg-gray-200 rounded-full h-2 mr-3">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 w-16 text-left">
                    {count} ({percentage}%)
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
