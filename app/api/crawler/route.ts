import { NextRequest } from "next/server";
import axios from "axios";
import * as cheerio from "cheerio";

export async function POST(req: NextRequest) {
  try {
    const { url } = await req.json();
    if (!url) {
      return Response.json({ error: "URL is required" }, { status: 400 });
    }

    const { data } = await axios.get(url);
    const $ = cheerio.load(data);

   // get description from meta tag
    const desc =
      $('meta[name="description"]').attr("content") || "No description found";

    return Response.json({ desc });
  } catch (err: any) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
