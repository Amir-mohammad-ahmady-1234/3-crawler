// News item interface
export interface NewsItem {
  title: string;
  url: string;
  description: string;
  image?: string;
  source: string;
  publishedAt?: string;
}

// API response interface
export interface NewsResponse {
  success: boolean;
  news: NewsItem[];
  total: number;
  error?: string;
}

// News source configuration
export interface NewsSource {
  name: string;
  url: string;
  titleSelector: string;
  descriptionSelector?: string;
  imageSelector?: string;
  linkSelector?: string;
  baseUrl?: string;
  category?: string;
  language: "fa" | "en";
}

// Crawler request interface
export interface CrawlerRequest {
  topic: string;
  count?: number;
  sources?: string[];
}

// Filter options
export interface FilterOptions {
  source: string;
  count: number;
  language?: "all" | "fa" | "en";
}
