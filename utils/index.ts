import { NewsItem } from "../types";

/**
 * Convert relative URL to absolute URL
 */
export function makeAbsoluteUrl(url: string, baseUrl: string): string {
  try {
    return new URL(url, baseUrl).href;
  } catch (error) {
    console.error("Error making URL absolute:", error);
    return url;
  }
}

/**
 * Remove duplicate news items based on URL
 */
export function removeDuplicates(news: NewsItem[]): NewsItem[] {
  const seen = new Set<string>();
  return news.filter((item) => {
    if (seen.has(item.url)) {
      return false;
    }
    seen.add(item.url);
    return true;
  });
}

/**
 * Clean and format text content
 */
export function cleanText(text: string): string {
  return text.replace(/\s+/g, " ").replace(/\n+/g, " ").trim();
}

/**
 * Extract domain name from URL
 */
export function getDomainName(url: string): string {
  try {
    return new URL(url).hostname.replace("www.", "");
  } catch {
    return "unknown";
  }
}

/**
 * Validate image URL
 */
export function isValidImageUrl(url: string): boolean {
  try {
    const urlObj = new URL(url);
    return ["http:", "https:"].includes(urlObj.protocol);
  } catch {
    return false;
  }
}

/**
 * Get default image URL for news items without images
 */
export function getDefaultImageUrl(): string {
  return "https://via.placeholder.com/400x250/4F46E5/FFFFFF?text=News";
}

/**
 * Format date for display
 */
export function formatDate(date: string | Date): string {
  try {
    const d = new Date(date);
    return d.toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return "تاریخ نامشخص";
  }
}

/**
 * Truncate text to specified length
 */
export function truncateText(text: string, maxLength: number = 150): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + "...";
}

/**
 * Check if topic matches in title or description
 */
export function matchesTopic(text: string, topic: string): boolean {
  const cleanText = text.toLowerCase().trim();
  const cleanTopic = topic.toLowerCase().trim();

  // Check for exact match or word boundary match
  const words = cleanTopic.split(/\s+/);
  return words.some(
    (word) =>
      cleanText.includes(word) || new RegExp(`\\b${word}\\b`).test(cleanText)
  );
}
