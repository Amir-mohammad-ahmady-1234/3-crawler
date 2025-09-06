"use client";

import { useState } from "react";
import { useTranslation } from "../hooks/useTranslation";

interface SearchFormProps {
  onSearch: (topic: string, count: number) => void;
  loading: boolean;
  searchQuery: string;
  onInputChange: (value: string) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  showSuggestions: boolean;
  onSuggestionSelect: (suggestion: string) => void;
  selectedSuggestion: number;
}

export default function SearchForm({
  onSearch,
  loading,
  searchQuery,
  onInputChange,
  onKeyDown,
  showSuggestions,
  onSuggestionSelect,
  selectedSuggestion,
}: SearchFormProps) {
  const [count, setCount] = useState(10);
  const { t } = useTranslation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim(), count);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Search Input */}
      <div className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={t("searchPlaceholder")}
          className="w-full px-4 py-3 pr-12 text-lg border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:border-blue-500 focus:outline-none transition-colors duration-200 shadow-sm dark:bg-gray-700 dark:text-white"
          disabled={loading}
        />
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
          <svg
            className="w-5 h-5 text-gray-400"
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
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
        {/* Count Selector */}
        <div className="flex items-center space-x-2 rtl:space-x-reverse">
          <label
            htmlFor="count"
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            {t("newsCount")}:
          </label>
          <select
            id="count"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:border-blue-500 focus:outline-none transition-colors duration-200 dark:bg-gray-700 dark:text-white"
            disabled={loading}
          >
            <option value={5}>5 {t("newsCount")}</option>
            <option value={10}>10 {t("newsCount")}</option>
            <option value={15}>15 {t("newsCount")}</option>
            <option value={20}>20 {t("newsCount")}</option>
            <option value={30}>30 {t("newsCount")}</option>
          </select>
        </div>

        {/* Search Button */}
        <button
          type="submit"
          disabled={loading}
          className="px-8 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
        >
          {loading ? (
            <div className="flex items-center">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              {t("loading")}
            </div>
          ) : (
            <div className="flex items-center">
              <svg
                className="w-5 h-5 mr-2"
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
              {t("searchButton")}
            </div>
          )}
        </button>
      </div>

      {/* Quick Search Suggestions */}
      <div className="flex flex-wrap gap-2 justify-center">
        {[
          "ورزش",
          "تکنولوژی",
          "سیاست",
          "اقتصاد",
          "فرهنگ",
          "sports",
          "technology",
          "politics",
        ].map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => setTopic(suggestion)}
            className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors duration-200"
            disabled={loading}
          >
            {suggestion}
          </button>
        ))}
      </div>
    </form>
  );
}
