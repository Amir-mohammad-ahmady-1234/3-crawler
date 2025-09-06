"use client";

import { NewsItem } from "../types";

interface FilterButtonsProps {
  news: NewsItem[];
  selectedSource: string;
  onSourceChange: (source: string) => void;
  selectedLanguage: "all" | "fa" | "en";
  onLanguageChange: (language: "all" | "fa" | "en") => void;
}

export default function FilterButtons({
  news,
  selectedSource,
  onSourceChange,
  selectedLanguage,
  onLanguageChange,
}: FilterButtonsProps) {
  // Get unique sources from news
  const sources = Array.from(new Set(news.map((item) => item.source))).sort();

  // Get language counts
  const languageCounts = news.reduce((acc, item) => {
    const isPersian = /[\u0600-\u06FF]/.test(item.title);
    const lang = isPersian ? "fa" : "en";
    acc[lang] = (acc[lang] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const totalCount = news.length;
  const persianCount = languageCounts.fa || 0;
  const englishCount = languageCounts.en || 0;

  return (
    <div className="space-y-4">
      {/* Language Filter */}
      <div className="flex flex-wrap gap-2 justify-center">
        <button
          onClick={() => onLanguageChange("all")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
            selectedLanguage === "all"
              ? "bg-blue-500 text-white shadow-md"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          همه ({totalCount})
        </button>

        <button
          onClick={() => onLanguageChange("fa")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
            selectedLanguage === "fa"
              ? "bg-green-500 text-white shadow-md"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          فارسی ({persianCount})
        </button>

        <button
          onClick={() => onLanguageChange("en")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
            selectedLanguage === "en"
              ? "bg-purple-500 text-white shadow-md"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          English ({englishCount})
        </button>
      </div>

      {/* Source Filter */}
      {sources.length > 0 && (
        <div className="flex flex-wrap gap-2 justify-center">
          <button
            onClick={() => onSourceChange("all")}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
              selectedSource === "all"
                ? "bg-blue-500 text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            همه منابع
          </button>

          {sources.map((source) => {
            const count = news.filter((item) => item.source === source).length;
            return (
              <button
                key={source}
                onClick={() => onSourceChange(source)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  selectedSource === source
                    ? "bg-indigo-500 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {source} ({count})
              </button>
            );
          })}
        </div>
      )}

      {/* Results Summary */}
      <div className="text-center text-sm text-gray-600">
        {selectedLanguage !== "all" && (
          <span className="inline-block bg-gray-100 px-3 py-1 rounded-full mr-2">
            {selectedLanguage === "fa" ? "فارسی" : "English"}
          </span>
        )}
        {selectedSource !== "all" && (
          <span className="inline-block bg-gray-100 px-3 py-1 rounded-full">
            {selectedSource}
          </span>
        )}
      </div>
    </div>
  );
}
