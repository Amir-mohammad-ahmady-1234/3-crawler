"use client";

import { useState, useEffect } from "react";
import { NewsItem, NewsResponse, FilterOptions } from "../types";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SearchForm from "../components/SearchForm";
import SearchSuggestions from "../components/SearchSuggestions";
import NewsGrid from "../components/NewsGrid";
import AdvancedFilter from "../components/AdvancedFilter";
import LoadMoreButton from "../components/LoadMoreButton";
import Statistics from "../components/Statistics";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import { useTranslation } from "../hooks/useTranslation";

export default function Home() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [filteredNews, setFilteredNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState<FilterOptions>({
    source: "all",
    count: 10,
    language: "all",
  });
  const [displayCount, setDisplayCount] = useState(10);
  const [sortBy, setSortBy] = useState("newest");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedSuggestion, setSelectedSuggestion] = useState(-1);
  const { t } = useTranslation();

  const handleSearch = async (topic: string, count: number) => {
    setLoading(true);
    setError("");
    setNews([]);
    setFilteredNews([]);
    setDisplayCount(10);
    setFilters((prev) => ({ ...prev, count }));

    try {
      const response = await fetch("/api/crawler", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, count }),
      });

      const data: NewsResponse = await response.json();

      if (!data.success) {
        setError(data.error || "خطای نامشخص");
        setNews([]);
        setFilteredNews([]);
      } else {
        setNews(data.news);
        setFilteredNews(data.news);
        setError("");
      }
    } catch (err: any) {
      setError(err.message || "خطا در ارتباط با سرور");
      setNews([]);
      setFilteredNews([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    setError("");
  };

  const handleFilterChange = (
    key: keyof FilterOptions,
    value: string | number
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleFilteredNews = (filtered: NewsItem[]) => {
    setFilteredNews(filtered);
    setDisplayCount(10); // Reset display count when filtering
  };

  const handleSortChange = (sort: string) => {
    setSortBy(sort);
  };

  const handleLoadMore = () => {
    setDisplayCount((prev) => Math.min(prev + 10, filteredNews.length));
  };

  const handleSuggestionSelect = (suggestion: string) => {
    setSearchQuery(suggestion);
    setShowSuggestions(false);
    handleSearch(suggestion, filters.count);
  };

  const handleInputChange = (value: string) => {
    setSearchQuery(value);
    setShowSuggestions(value.length > 0);
    setSelectedSuggestion(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showSuggestions) return;

    const suggestions = [
      "سیاست",
      "اقتصاد",
      "ورزش",
      "فناوری",
      "سلامت",
      "محیط زیست",
      "politics",
      "economy",
      "sports",
      "technology",
      "health",
      "environment",
    ];

    const filteredSuggestions = suggestions.filter((s) =>
      s.toLowerCase().includes(searchQuery.toLowerCase())
    );

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setSelectedSuggestion((prev) =>
          prev < filteredSuggestions.length - 1 ? prev + 1 : 0
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setSelectedSuggestion((prev) =>
          prev > 0 ? prev - 1 : filteredSuggestions.length - 1
        );
        break;
      case "Enter":
        e.preventDefault();
        if (
          selectedSuggestion >= 0 &&
          selectedSuggestion < filteredSuggestions.length
        ) {
          handleSuggestionSelect(filteredSuggestions[selectedSuggestion]);
        }
        break;
      case "Escape":
        setShowSuggestions(false);
        setSelectedSuggestion(-1);
        break;
    }
  };

  // Get news to display (limited by displayCount)
  const newsToDisplay = filteredNews.slice(0, displayCount);
  const hasMore = displayCount < filteredNews.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            📰 {t("heroTitle")}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
            {t("heroDescription")}
          </p>
        </div>

        {/* Search Form */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-8">
          <SearchForm
            onSearch={handleSearch}
            loading={loading}
            searchQuery={searchQuery}
            onInputChange={handleInputChange}
            onKeyDown={handleKeyDown}
            showSuggestions={showSuggestions}
            onSuggestionSelect={handleSuggestionSelect}
            selectedSuggestion={selectedSuggestion}
          />
        </div>

        {/* Search Suggestions */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-center">
            {t("searchSuggestions")}
          </h3>
          <SearchSuggestions
            onSuggestionSelect={handleSuggestionSelect}
            loading={loading}
            searchQuery={searchQuery}
            showSuggestions={showSuggestions}
            selectedSuggestion={selectedSuggestion}
          />
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-8">
            <ErrorMessage message={error} onRetry={handleRetry} type="error" />
          </div>
        )}

        {/* Statistics */}
        {news.length > 0 && !loading && <Statistics news={news} />}

        {/* Advanced Filters */}
        {news.length > 0 && !loading && (
          <AdvancedFilter
            news={news}
            onFilteredNews={handleFilteredNews}
            onSortChange={handleSortChange}
          />
        )}

        {/* Loading State */}
        {loading && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8">
            <LoadingSpinner message={t("loading")} />
          </div>
        )}

        {/* News Grid */}
        {!loading && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8">
            {news.length > 0 && (
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {t("resultsFound")}
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                  {newsToDisplay.length} {t("newsCount")} از{" "}
                  {filteredNews.length} {t("newsCount")} {t("resultsFound")}
                  {filteredNews.length !== news.length && (
                    <span className="text-blue-600 dark:text-blue-400">
                      {" "}
                      ({news.length} {t("newsCount")} کل)
                    </span>
                  )}
                </p>
              </div>
            )}

            <NewsGrid news={newsToDisplay} loading={loading} />

            {/* Load More Button */}
            {news.length > 0 && hasMore && (
              <LoadMoreButton
                onLoadMore={handleLoadMore}
                loading={false}
                hasMore={hasMore}
                currentCount={newsToDisplay.length}
                totalCount={filteredNews.length}
              />
            )}
          </div>
        )}

        {/* No Results */}
        {!loading && news.length === 0 && !error && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-12 text-center">
            <div className="w-24 h-24 mx-auto mb-4 text-gray-300 dark:text-gray-600">
              <svg fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-2">
              {t("noResults")}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
              {t("noResultsDescription")}
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
