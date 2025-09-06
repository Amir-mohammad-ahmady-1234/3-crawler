import axios from "axios";
import * as cheerio from "cheerio";
import { NewsItem, NewsSource, CrawlerRequest } from "../types";
import { newsSources } from "./newsSources";
import {
  makeAbsoluteUrl,
  removeDuplicates,
  cleanText,
  getDomainName,
  isValidImageUrl,
  getDefaultImageUrl,
  matchesTopic,
} from "../utils";

/**
 * Crawl a single news source
 */
async function crawlSource(
  source: NewsSource,
  topic: string
): Promise<NewsItem[]> {
  try {
    console.log(`Crawling ${source.name}...`);

    const response = await axios.get(source.url, {
      timeout: 10000,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
      },
    });

    const $ = cheerio.load(response.data);
    const newsItems: NewsItem[] = [];

    // Find all news items using the title selector
    $(source.titleSelector).each((_, element) => {
      try {
        const $element = $(element);

        // Extract title
        const title = cleanText($element.text());
        if (!title || title.length < 10) return;

        // Extract URL
        let url = $element.attr("href") || "";
        if (!url) {
          // Try to find link in parent elements
          const linkElement = $element.closest("a");
          url = linkElement.attr("href") || "";
        }

        if (!url) return;

        // Make URL absolute
        url = makeAbsoluteUrl(url, source.url);

        // Extract description
        let description = "";
        if (source.descriptionSelector) {
          const descElement = $element
            .closest("article, .news-item, .post, .story")
            .find(source.descriptionSelector)
            .first();
          if (descElement.length) {
            description = cleanText(descElement.text());
          }
        }

        // Fallback to meta description
        if (!description) {
          description = $('meta[name="description"]').attr("content") || "";
          description = cleanText(description);
        }

        // Extract image
        let image = "";
        if (source.imageSelector) {
          const imgElement = $element
            .closest("article, .news-item, .post, .story")
            .find(source.imageSelector)
            .first();
          if (imgElement.length) {
            image = imgElement.attr("src") || imgElement.attr("data-src") || "";
            if (image && !image.startsWith("http")) {
              image = makeAbsoluteUrl(image, source.url);
            }
          }
        }

        // Validate image URL
        if (image && !isValidImageUrl(image)) {
          image = "";
        }

        // Use default image if none found
        if (!image) {
          image = getDefaultImageUrl();
        }

        // Check if topic matches (more flexible matching)
        const titleMatches = matchesTopic(title, topic);
        const descriptionMatches = description
          ? matchesTopic(description, topic)
          : false;

        // Also check for partial matches and related terms
        const hasRelevantContent =
          titleMatches ||
          descriptionMatches ||
          title.toLowerCase().includes(topic.toLowerCase()) ||
          (description &&
            description.toLowerCase().includes(topic.toLowerCase()));

        if (hasRelevantContent) {
          newsItems.push({
            title,
            url,
            description: description || "توضیحی موجود نیست",
            image,
            source: source.name,
            publishedAt: new Date().toISOString(),
          });
        }
      } catch (error) {
        console.error(`Error processing item in ${source.name}:`, error);
      }
    });

    console.log(`Found ${newsItems.length} items from ${source.name}`);
    return newsItems;
  } catch (error) {
    console.error(`Failed to crawl ${source.name}:`, error);
    return [];
  }
}

/**
 * Main crawler function
 */
export async function crawlNews(request: CrawlerRequest): Promise<NewsItem[]> {
  const { topic, count = 20, sources: requestedSources } = request;

  if (!topic || topic.trim().length === 0) {
    throw new Error("Topic is required");
  }

  console.log(`Starting crawl for topic: "${topic}"`);

  // Filter sources if specific ones are requested
  let sourcesToCrawl = newsSources;
  if (requestedSources && requestedSources.length > 0) {
    sourcesToCrawl = newsSources.filter((source) =>
      requestedSources.includes(source.name)
    );
  }

  // Crawl all sources in parallel (with limited concurrency)
  const batchSize = 5;
  const allNews: NewsItem[] = [];

  for (let i = 0; i < sourcesToCrawl.length; i += batchSize) {
    const batch = sourcesToCrawl.slice(i, i + batchSize);

    const batchPromises = batch.map((source) => crawlSource(source, topic));

    try {
      const batchResults = await Promise.allSettled(batchPromises);

      batchResults.forEach((result, index) => {
        if (result.status === "fulfilled") {
          allNews.push(...result.value);
        } else {
          console.error(`Batch ${i + index} failed:`, result.reason);
        }
      });
    } catch (error) {
      console.error(`Batch ${i} failed:`, error);
    }

    // Small delay between batches to be respectful
    if (i + batchSize < sourcesToCrawl.length) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }

  // Remove duplicates and limit results
  const uniqueNews = removeDuplicates(allNews);
  const limitedNews = uniqueNews.slice(0, count);

  console.log(
    `Crawl completed. Found ${limitedNews.length} unique news items.`
  );

  return limitedNews;
}

/**
 * Get available news sources
 */
export function getAvailableSources(): NewsSource[] {
  return newsSources;
}

/**
 * Get sources by language
 */
export function getSourcesByLanguage(
  language: "all" | "fa" | "en"
): NewsSource[] {
  if (language === "all") return newsSources;
  return newsSources.filter((source) => source.language === language);
}

/**
 * Extract text using multiple selector strategies
 */
function extractText($: cheerio.CheerioAPI, selector: string): string {
  if (!selector) return "";

  // Try primary selector
  let text = $(selector).first().text().trim();
  if (text) return text;

  // Try alternative selectors
  const alternatives = [
    `${selector} h1, ${selector} h2, ${selector} h3`,
    `${selector} .title, ${selector} .headline`,
    `${selector} a`,
    `${selector} span`,
    `${selector} p`,
  ];

  for (const alt of alternatives) {
    text = $(alt).first().text().trim();
    if (text) return text;
  }

  return "";
}

/**
 * Extract image using multiple strategies
 */
function extractImage(
  $: cheerio.CheerioAPI,
  selector: string,
  baseUrl: string
): string {
  if (!selector) return "";

  // Try primary selector
  let img =
    $(selector).first().attr("src") || $(selector).first().attr("data-src");
  if (img) {
    if (!img.startsWith("http")) {
      img = makeAbsoluteUrl(img, baseUrl);
    }
    if (isValidImageUrl(img)) return img;
  }

  // Try alternative selectors
  const alternatives = [
    `${selector} img`,
    `${selector} [data-src]`,
    `${selector} [data-lazy]`,
    `${selector} picture img`,
    `${selector} source`,
  ];

  for (const alt of alternatives) {
    img = $(alt).first().attr("src") || $(alt).first().attr("data-src");
    if (img) {
      if (!img.startsWith("http")) {
        img = makeAbsoluteUrl(img, baseUrl);
      }
      if (isValidImageUrl(img)) return img;
    }
  }

  return "";
}

/**
 * Extract link using multiple strategies
 */
function extractLink(
  $: cheerio.CheerioAPI,
  selector: string,
  baseUrl: string
): string {
  if (!selector) return "";

  // Try primary selector
  let link = $(selector).first().attr("href");
  if (link) {
    if (!link.startsWith("http")) {
      link = makeAbsoluteUrl(link, baseUrl);
    }
    return link;
  }

  // Try alternative selectors
  const alternatives = [
    `${selector} a`,
    `${selector} [href]`,
    `${selector} .link`,
  ];

  for (const alt of alternatives) {
    link = $(alt).first().attr("href");
    if (link) {
      if (!link.startsWith("http")) {
        link = makeAbsoluteUrl(link, baseUrl);
      }
      return link;
    }
  }

  return "";
}
