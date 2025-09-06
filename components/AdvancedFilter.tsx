"use client";

import { useState, useMemo } from "react";
import { NewsItem } from "../types";

interface AdvancedFilterProps {
  news: NewsItem[];
  onFilteredNews: (filteredNews: NewsItem[]) => void;
  onSortChange: (sortBy: string) => void;
}

export default function AdvancedFilter({
  news,
  onFilteredNews,
  onSortChange,
}: AdvancedFilterProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSource, setSelectedSource] = useState("all");
  const [selectedLanguage, setSelectedLanguage] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  // Get unique sources
  const sources = useMemo(() => {
    return Array.from(new Set(news.map((item) => item.source))).sort();
  }, [news]);

  // Get language counts
  const languageCounts = useMemo(() => {
    return news.reduce((acc, item) => {
      const isPersian = /[\u0600-\u06FF]/.test(item.title);
      const lang = isPersian ? "fa" : "en";
      acc[lang] = (acc[lang] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  }, [news]);

  // Filter and sort news
  const filteredAndSortedNews = useMemo(() => {
    let filtered = news;

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.source.toLowerCase().includes(query)
      );
    }

    // Source filter
    if (selectedSource !== "all") {
      filtered = filtered.filter((item) => item.source === selectedSource);
    }

    // Language filter
    if (selectedLanguage !== "all") {
      filtered = filtered.filter((item) => {
        const isPersian = /[\u0600-\u06FF]/.test(item.title);
        const itemLanguage = isPersian ? "fa" : "en";
        return itemLanguage === selectedLanguage;
      });
    }

    // Sort
    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return (
            new Date(b.publishedAt || 0).getTime() -
            new Date(a.publishedAt || 0).getTime()
          );
        case "oldest":
          return (
            new Date(a.publishedAt || 0).getTime() -
            new Date(b.publishedAt || 0).getTime()
          );
        case "title-asc":
          return a.title.localeCompare(b.title);
        case "title-desc":
          return b.title.localeCompare(a.title);
        case "source":
          return a.source.localeCompare(b.source);
        default:
          return 0;
      }
    });

    return filtered;
  }, [news, searchQuery, selectedSource, selectedLanguage, sortBy]);

  // Update parent component when filters change
  useMemo(() => {
    onFilteredNews(filteredAndSortedNews);
    onSortChange(sortBy);
  }, [filteredAndSortedNews, onFilteredNews, sortBy, onSortChange]);

  const totalCount = news.length;
  const filteredCount = filteredAndSortedNews.length;
  const persianCount = languageCounts.fa || 0;
  const englishCount = languageCounts.en || 0;

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
      <div className="space-y-6">
        {/* Search Bar */}
        <div className="relative">
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <svg
              className="h-5 w-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="جستجوی فوری در نتایج..."
            className="w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
          />
        </div>

        {/* Filters Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Language Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              زبان
            </label>
            <div className="flex space-x-2 rtl:space-x-reverse">
              <button
                onClick={() => setSelectedLanguage("all")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedLanguage === "all"
                    ? "bg-blue-500 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                همه ({totalCount})
              </button>
              <button
                onClick={() => setSelectedLanguage("fa")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedLanguage === "fa"
                    ? "bg-green-500 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                فارسی ({persianCount})
              </button>
              <button
                onClick={() => setSelectedLanguage("en")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedLanguage === "en"
                    ? "bg-purple-500 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                English ({englishCount})
              </button>
            </div>
          </div>

          {/* Source Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              منبع
            </label>
            <select
              value={selectedSource}
              onChange={(e) => setSelectedSource(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
            >
              <option value="all">همه منابع</option>
              {sources.map((source) => {
                const count = news.filter(
                  (item) => item.source === source
                ).length;
                return (
                  <option key={source} value={source}>
                    {source} ({count})
                  </option>
                );
              })}
            </select>
          </div>

          {/* Sort Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              مرتب‌سازی
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
            >
              <option value="newest">جدیدترین</option>
              <option value="oldest">قدیمی‌ترین</option>
              <option value="title-asc">عنوان (الف-ی)</option>
              <option value="title-desc">عنوان (ی-الف)</option>
              <option value="source">منبع</option>
            </select>
          </div>
        </div>

        {/* Results Summary */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-200">
          <div className="text-sm text-gray-600">
            <span className="font-medium">{filteredCount}</span> خبر از{" "}
            <span className="font-medium">{totalCount}</span> خبر یافت شد
            {searchQuery && (
              <span className="text-blue-600"> برای "{searchQuery}"</span>
            )}
          </div>

          {/* Active Filters */}
          <div className="flex flex-wrap gap-2">
            {selectedLanguage !== "all" && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                {selectedLanguage === "fa" ? "فارسی" : "English"}
                <button
                  onClick={() => setSelectedLanguage("all")}
                  className="ml-2 text-blue-600 hover:text-blue-800"
                >
                  ×
                </button>
              </span>
            )}
            {selectedSource !== "all" && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                {selectedSource}
                <button
                  onClick={() => setSelectedSource("all")}
                  className="ml-2 text-green-600 hover:text-green-800"
                >
                  ×
                </button>
              </span>
            )}
            {searchQuery && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                جستجو: {searchQuery}
                <button
                  onClick={() => setSearchQuery("")}
                  className="ml-2 text-purple-600 hover:text-purple-800"
                >
                  ×
                </button>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
