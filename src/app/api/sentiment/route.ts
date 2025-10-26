import { NextResponse } from "next/server";
import { getInsightsForTickers } from "@/lib/patternMatcher";

export async function POST(request: Request) {
  try {
    const { tickers } = await request.json();

    // Validate input
    if (!Array.isArray(tickers) || tickers.length === 0) {
      return NextResponse.json(
        { error: "Please provide an array of ticker symbols" },
        { status: 400 }
      );
    }

    // Limit to 5 tickers to avoid rate limits and slow responses
    if (tickers.length > 5) {
      return NextResponse.json(
        { error: "Maximum 5 tickers allowed per request" },
        { status: 400 }
      );
    }

    // Fetch real data and generate insights
    const insights = await getInsightsForTickers(tickers);

    // If no valid insights were returned, send helpful error
    if (insights.length === 0) {
      return NextResponse.json(
        {
          error:
            "Unable to fetch data for any of the provided tickers. Please check the symbols and try again.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(insights);
  } catch (error) {
    console.error("Error in /api/sentiment:", error);
    return NextResponse.json(
      { error: "Failed to fetch sentiment data. Please try again." },
      { status: 500 }
    );
  }
}
