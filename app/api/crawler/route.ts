import { NextRequest } from "next/server";
import { crawlNews } from "../../../services/newsCrawler";
import { CrawlerRequest, NewsResponse } from "../../../types";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { topic, count = 20, sources } = body as CrawlerRequest;

    // Validate input
    if (!topic || typeof topic !== "string" || topic.trim().length === 0) {
      return Response.json(
        {
          success: false,
          error: "موضوع جستجو الزامی است",
          news: [],
          total: 0,
        } as NewsResponse,
        { status: 400 }
      );
    }

    if (count && (count < 1 || count > 50)) {
      return Response.json(
        {
          success: false,
          error: "تعداد اخبار باید بین 1 تا 50 باشد",
          news: [],
          total: 0,
        } as NewsResponse,
        { status: 400 }
      );
    }

    console.log(`Starting news crawl for topic: "${topic}"`);

    // Crawl news
    const news = await crawlNews({
      topic: topic.trim(),
      count,
      sources,
    });

    console.log(`Crawl completed. Found ${news.length} news items.`);

    return Response.json({
      success: true,
      news,
      total: news.length,
      topic: topic.trim(),
    } as NewsResponse);
  } catch (error: any) {
    console.error("Crawler API error:", error);

    return Response.json(
      {
        success: false,
        error: error.message || "خطای داخلی سرور",
        news: [],
        total: 0,
      } as NewsResponse,
      { status: 500 }
    );
  }
}

// Health check endpoint
export async function GET() {
  return Response.json({
    success: true,
    message: "News Crawler API is running",
    timestamp: new Date().toISOString(),
  });
}
