import { StockAnalysis, StockInsight } from "@/types/stock";
import { templates, fallbackTemplate } from "./templates";

/**
 * Match stock analysis data to the most appropriate educational template
 * Returns an insight object with educational content
 */
export function matchPattern(data: StockAnalysis): StockInsight {
  // Try to find the first matching template
  // Templates are ordered by specificity, so we check them in order
  for (const template of templates) {
    if (template.condition(data)) {
      const insight = template.insight(data);
      return {
        ticker: data.ticker,
        ...insight,
      };
    }
  }

  // If no specific pattern matches, use the fallback
  const fallbackInsight = fallbackTemplate.insight(data);
  return {
    ticker: data.ticker,
    ...fallbackInsight,
  };
}

/**
 * Process multiple tickers and return their insights
 * Filters out any tickers that fail to fetch data
 */
export async function getInsightsForTickers(
  tickers: string[]
): Promise<StockInsight[]> {
  const { fetchStockAnalysis } = await import("./stockData");

  // Fetch all analyses in parallel
  const analyses = await Promise.all(
    tickers.map((ticker) => fetchStockAnalysis(ticker))
  );

  // Filter out nulls (failed fetches) and match to patterns
  const insights = analyses
    .filter((analysis): analysis is StockAnalysis => analysis !== null)
    .map((analysis) => matchPattern(analysis));

  return insights;
}
