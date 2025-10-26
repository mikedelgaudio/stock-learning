// Stock data from Yahoo Finance
export interface StockQuote {
  ticker: string;
  regularMarketPrice: number;
  regularMarketChange: number;
  regularMarketChangePercent: number;
  regularMarketVolume: number;
  averageVolume?: number;
  regularMarketPreviousClose: number;
}

// StockTwits sentiment data
export interface StockTwitsSentiment {
  ticker: string;
  messageCount: number;
  bullishCount: number;
  bearishCount: number;
  neutralCount: number;
  bullishPercent: number;
  bearishPercent: number;
}

// Combined analysis data
export interface StockAnalysis {
  ticker: string;
  price: number;
  priceChange: number;
  priceChangePercent: number;
  volume: number;
  volumeRatio?: number; // current volume / average volume
  sentiment: StockTwitsSentiment;
}

// Educational insight structure
export interface StockInsight {
  ticker: string;
  sentiment: "positive" | "negative" | "neutral" | "mixed";
  whatsHappening: string;
  whyItMatters: string;
  whatToWatch: string;
}

// Template structure
export interface TemplatePattern {
  id: string;
  name: string;
  condition: (data: StockAnalysis) => boolean;
  insight: (data: StockAnalysis) => Omit<StockInsight, "ticker">;
}
