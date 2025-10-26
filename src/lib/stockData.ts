import YahooFinance from "yahoo-finance2";
import {
  StockQuote,
  StockTwitsSentiment,
  StockAnalysis,
} from "@/types/stock";

// Create Yahoo Finance instance
const yahooFinance = new YahooFinance();

/**
 * Fetch stock price and volume data from Yahoo Finance
 */
export async function fetchYahooFinanceData(
  ticker: string
): Promise<StockQuote | null> {
  try {
    const quote = await yahooFinance.quote(ticker);

    if (!quote) {
      console.error(`No quote data found for ${ticker}`);
      return null;
    }

    return {
      ticker: ticker.toUpperCase(),
      regularMarketPrice: quote.regularMarketPrice ?? 0,
      regularMarketChange: quote.regularMarketChange ?? 0,
      regularMarketChangePercent: quote.regularMarketChangePercent ?? 0,
      regularMarketVolume: quote.regularMarketVolume ?? 0,
      averageVolume: quote.averageDailyVolume10Day,
      regularMarketPreviousClose: quote.regularMarketPreviousClose ?? 0,
    };
  } catch (error) {
    console.error(`Error fetching Yahoo Finance data for ${ticker}:`, error);
    return null;
  }
}

/**
 * Fetch sentiment data from StockTwits
 * Calculates aggregate bullish/bearish percentages from recent messages
 */
export async function fetchStockTwitsSentiment(
  ticker: string
): Promise<StockTwitsSentiment | null> {
  try {
    const response = await fetch(
      `https://api.stocktwits.com/api/2/streams/symbol/${ticker}.json`,
      {
        headers: {
          "Accept": "application/json",
        },
      }
    );

    if (!response.ok) {
      console.error(
        `StockTwits API error for ${ticker}: ${response.status} ${response.statusText}`
      );
      return null;
    }

    const data = await response.json();

    if (!data.messages || data.messages.length === 0) {
      console.error(`No messages found for ${ticker} on StockTwits`);
      return null;
    }

    // Count sentiment from messages
    let bullishCount = 0;
    let bearishCount = 0;
    let neutralCount = 0;

    data.messages.forEach((message: any) => {
      const sentiment = message.entities?.sentiment?.basic;
      if (sentiment === "Bullish") {
        bullishCount++;
      } else if (sentiment === "Bearish") {
        bearishCount++;
      } else {
        neutralCount++;
      }
    });

    const totalMessages = data.messages.length;
    const messagesWithSentiment = bullishCount + bearishCount;

    // If very few messages have sentiment labels, use 50/50 as default
    if (messagesWithSentiment < 5) {
      return {
        ticker: ticker.toUpperCase(),
        messageCount: totalMessages,
        bullishCount: 0,
        bearishCount: 0,
        neutralCount: totalMessages,
        bullishPercent: 50,
        bearishPercent: 50,
      };
    }

    const bullishPercent = (bullishCount / messagesWithSentiment) * 100;
    const bearishPercent = (bearishCount / messagesWithSentiment) * 100;

    return {
      ticker: ticker.toUpperCase(),
      messageCount: totalMessages,
      bullishCount,
      bearishCount,
      neutralCount,
      bullishPercent,
      bearishPercent,
    };
  } catch (error) {
    console.error(`Error fetching StockTwits data for ${ticker}:`, error);
    return null;
  }
}

/**
 * Combine Yahoo Finance and StockTwits data into a single analysis object
 */
export async function fetchStockAnalysis(
  ticker: string
): Promise<StockAnalysis | null> {
  try {
    // Fetch both data sources in parallel
    const [quoteData, sentimentData] = await Promise.all([
      fetchYahooFinanceData(ticker),
      fetchStockTwitsSentiment(ticker),
    ]);

    if (!quoteData) {
      console.error(`Failed to fetch quote data for ${ticker}`);
      return null;
    }

    // If StockTwits fails, use neutral sentiment as fallback
    const sentiment: StockTwitsSentiment = sentimentData ?? {
      ticker: ticker.toUpperCase(),
      messageCount: 0,
      bullishCount: 0,
      bearishCount: 0,
      neutralCount: 0,
      bullishPercent: 50,
      bearishPercent: 50,
    };

    // Calculate volume ratio if average volume is available
    const volumeRatio = quoteData.averageVolume
      ? quoteData.regularMarketVolume / quoteData.averageVolume
      : undefined;

    return {
      ticker: ticker.toUpperCase(),
      price: quoteData.regularMarketPrice,
      priceChange: quoteData.regularMarketChange,
      priceChangePercent: quoteData.regularMarketChangePercent,
      volume: quoteData.regularMarketVolume,
      volumeRatio,
      sentiment,
    };
  } catch (error) {
    console.error(`Error creating stock analysis for ${ticker}:`, error);
    return null;
  }
}
