import { TemplatePattern, StockAnalysis } from "@/types/stock";

export const templates: TemplatePattern[] = [
  // Pattern 1: High bullish sentiment but price is flat
  {
    id: "high_bullish_flat_price",
    name: "Priced In",
    condition: (data) =>
      data.sentiment.bullishPercent >= 70 &&
      Math.abs(data.priceChangePercent) < 1,
    insight: (data) => ({
      sentiment: "neutral",
      whatsHappening: `${data.ticker} has ${Math.round(data.sentiment.bullishPercent)}% bullish sentiment on social media, but the price is unchanged (${data.priceChangePercent > 0 ? "+" : ""}${data.priceChangePercent.toFixed(2)}%).`,
      whyItMatters:
        "When everyone is excited but the stock doesn't move, the good news is likely already 'priced in.' Markets are forward-looking - if everyone expects something good, they've already bought.",
      whatToWatch:
        "Look for actual fundamental changes (earnings beats, new revenue) not just hype. Sentiment alone doesn't move stocks long-term.",
    }),
  },

  // Pattern 2: High bullish sentiment but price is falling
  {
    id: "high_bullish_price_down",
    name: "Sentiment Trap",
    condition: (data) =>
      data.sentiment.bullishPercent >= 70 && data.priceChangePercent < -2,
    insight: (data) => ({
      sentiment: "negative",
      whatsHappening: `${data.ticker} is down ${Math.abs(data.priceChangePercent).toFixed(2)}% despite ${Math.round(data.sentiment.bullishPercent)}% of social media being bullish.`,
      whyItMatters:
        "When retail sentiment is very positive but the stock falls anyway, it often means institutional investors (the 'smart money') are selling. Price action reveals the truth.",
      whatToWatch:
        "Check the volume - if it's high, this could be distribution (big players selling to excited retail). If volume is low, it might just be temporary weakness.",
    }),
  },

  // Pattern 3: High bearish sentiment but price is rising
  {
    id: "high_bearish_price_up",
    name: "Contrarian Signal",
    condition: (data) =>
      data.sentiment.bearishPercent >= 60 && data.priceChangePercent > 2,
    insight: (data) => ({
      sentiment: "positive",
      whatsHappening: `${data.ticker} is up ${data.priceChangePercent.toFixed(2)}% even though ${Math.round(data.sentiment.bearishPercent)}% of social sentiment is bearish.`,
      whyItMatters:
        "When a stock rises despite negative sentiment, it suggests institutional buying or that the bad news is overblown. Smart money often buys when retail is pessimistic.",
      whatToWatch:
        "Look for signs of accumulation - is volume increasing? Are there institutional buyers stepping in? Contrarian plays work when fundamentals support them.",
    }),
  },

  // Pattern 4: Strong upward momentum with high volume
  {
    id: "strong_momentum",
    name: "Momentum Play",
    condition: (data) =>
      data.priceChangePercent > 3 && (data.volumeRatio ?? 1) > 2,
    insight: (data) => ({
      sentiment: "positive",
      whatsHappening: `${data.ticker} is surging ${data.priceChangePercent.toFixed(2)}% on ${data.volumeRatio ? (data.volumeRatio * 100).toFixed(0) + "%" : "significantly elevated"} volume compared to average.`,
      whyItMatters:
        "Large price moves with high volume indicate strong conviction. When many participants are buying aggressively, it creates momentum that can continue short-term.",
      whatToWatch:
        "Momentum can reverse quickly. Watch for profit-taking (price stalls despite good news) or check if this is driven by news that could fade.",
    }),
  },

  // Pattern 5: Panic selling
  {
    id: "panic_selling",
    name: "Panic Selling",
    condition: (data) =>
      data.priceChangePercent < -3 && (data.volumeRatio ?? 1) > 2,
    insight: (data) => ({
      sentiment: "negative",
      whatsHappening: `${data.ticker} is plunging ${Math.abs(data.priceChangePercent).toFixed(2)}% on heavy volume (${data.volumeRatio ? (data.volumeRatio * 100).toFixed(0) + "%" : "well above"} average).`,
      whyItMatters:
        "Sharp drops on high volume suggest panic selling or major negative news. This level of selling pressure often overshoots fundamental value in the short term.",
      whatToWatch:
        "Panic creates opportunity - but only if fundamentals are intact. Is this sector-wide? Company-specific? Wait for volume to normalize before assuming a bottom.",
    }),
  },

  // Pattern 6: Quiet drift upward
  {
    id: "quiet_drift_up",
    name: "Stealth Accumulation",
    condition: (data) =>
      data.priceChangePercent > 1 &&
      data.priceChangePercent < 3 &&
      (data.volumeRatio ?? 1) < 1.2,
    insight: (data) => ({
      sentiment: "positive",
      whatsHappening: `${data.ticker} is quietly up ${data.priceChangePercent.toFixed(2)}% on normal volume, without much social media buzz.`,
      whyItMatters:
        "Steady gains on normal volume often indicate patient accumulation by informed buyers. This is healthier than volatile hype-driven moves.",
      whatToWatch:
        "Quiet uptrends can continue for weeks. Watch for breakouts above resistance levels or sudden volume spikes that could signal the broader market catching on.",
    }),
  },

  // Pattern 7: Low conviction gain
  {
    id: "low_conviction_gain",
    name: "Weak Rally",
    condition: (data) =>
      data.priceChangePercent > 2 && (data.volumeRatio ?? 1) < 0.7,
    insight: (data) => ({
      sentiment: "neutral",
      whatsHappening: `${data.ticker} is up ${data.priceChangePercent.toFixed(2)}%, but volume is below average (only ${data.volumeRatio ? (data.volumeRatio * 100).toFixed(0) + "%" : "~70%"} of normal).`,
      whyItMatters:
        "Price gains on low volume lack conviction. It means fewer participants are driving the move - often a sign the rally is fragile and could reverse easily.",
      whatToWatch:
        "For this move to sustain, you need volume confirmation. Watch if volume picks up on the next green day, or if the stock gives back gains on normal volume.",
    }),
  },

  // Pattern 8: Mixed signals
  {
    id: "mixed_signals",
    name: "Uncertainty",
    condition: (data) =>
      data.sentiment.bullishPercent > 40 &&
      data.sentiment.bullishPercent < 60 &&
      Math.abs(data.priceChangePercent) < 2,
    insight: (data) => ({
      sentiment: "mixed",
      whatsHappening: `${data.ticker} shows mixed sentiment (${Math.round(data.sentiment.bullishPercent)}% bullish) and is moving sideways (${data.priceChangePercent > 0 ? "+" : ""}${data.priceChangePercent.toFixed(2)}%).`,
      whyItMatters:
        "When both sentiment and price are indecisive, the market is waiting for a catalyst. This is a consolidation phase where buyers and sellers are balanced.",
      whatToWatch:
        "Look for the next catalyst - earnings, product news, sector rotation. The direction of the breakout often depends on the broader market trend.",
    }),
  },

  // Pattern 9: Earnings pop
  {
    id: "earnings_pop",
    name: "Earnings Beat",
    condition: (data) =>
      data.priceChangePercent > 5 && (data.volumeRatio ?? 1) > 3,
    insight: (data) => ({
      sentiment: "positive",
      whatsHappening: `${data.ticker} is exploding ${data.priceChangePercent.toFixed(2)}% higher on massive volume (${data.volumeRatio ? (data.volumeRatio * 100).toFixed(0) + "%" : "3x+"} average) - likely an earnings beat or major news.`,
      whyItMatters:
        "Huge moves on extreme volume usually follow major positive surprises. When a company significantly beats expectations, it can re-rate higher as analysts revise targets.",
      whatToWatch:
        "Check the guidance for next quarter. Also watch for profit-taking in the next few days - big gap-ups often get digested before continuing higher.",
    }),
  },

  // Pattern 10: Dead cat bounce
  {
    id: "dead_cat_bounce",
    name: "Bounce After Selloff",
    condition: (data) =>
      data.priceChangePercent > 2 &&
      data.priceChangePercent < 5 &&
      data.sentiment.bearishPercent > 55,
    insight: (data) => ({
      sentiment: "neutral",
      whatsHappening: `${data.ticker} is bouncing ${data.priceChangePercent.toFixed(2)}% today, but sentiment remains bearish (${Math.round(data.sentiment.bearishPercent)}% bearish).`,
      whyItMatters:
        "After sharp selloffs, stocks often bounce as short-term traders take profits or bargain hunters step in. But if sentiment stays negative, it could be a 'dead cat bounce' - temporary relief before more downside.",
      whatToWatch:
        "For this to be a real reversal, you need multiple days of gains and improving sentiment. One up day doesn't make a trend - watch if buying pressure continues.",
    }),
  },

  // Pattern 11: High bullish sentiment with strong gains
  {
    id: "hype_momentum",
    name: "FOMO Rally",
    condition: (data) =>
      data.sentiment.bullishPercent >= 75 && data.priceChangePercent > 3,
    insight: (data) => ({
      sentiment: "positive",
      whatsHappening: `${data.ticker} is soaring ${data.priceChangePercent.toFixed(2)}% with extremely bullish social sentiment (${Math.round(data.sentiment.bullishPercent)}% bullish).`,
      whyItMatters:
        "When both price and sentiment are extremely positive, it often signals FOMO (fear of missing out). These moves can continue, but they're also prone to sharp reversals when momentum breaks.",
      whatToWatch:
        "Watch for the first down day on high volume - that's often when late buyers panic. Also check if insiders or institutions are selling into the hype.",
    }),
  },

  // Pattern 12: Consolidating after gains
  {
    id: "healthy_consolidation",
    name: "Healthy Pullback",
    condition: (data) =>
      data.priceChangePercent > -2 &&
      data.priceChangePercent < 0 &&
      (data.volumeRatio ?? 1) < 1 &&
      data.sentiment.bullishPercent > 55,
    insight: (data) => ({
      sentiment: "positive",
      whatsHappening: `${data.ticker} is down slightly (${data.priceChangePercent.toFixed(2)}%) on low volume, but sentiment remains positive (${Math.round(data.sentiment.bullishPercent)}% bullish).`,
      whyItMatters:
        "Small pullbacks on low volume after gains are healthy. It shows profit-taking is orderly and most holders are confident. This is how strong uptrends digest gains.",
      whatToWatch:
        "Look for the stock to find support and resume the uptrend. If it breaks below recent lows on high volume, the trend might be changing.",
    }),
  },
];

// Fallback template when no specific pattern matches
export const fallbackTemplate: TemplatePattern = {
  id: "general_analysis",
  name: "General Market Movement",
  condition: () => true, // Always matches
  insight: (data) => {
    const isPositive = data.priceChangePercent > 0;
    const sentimentDescription =
      data.sentiment.bullishPercent > 60
        ? "bullish"
        : data.sentiment.bearishPercent > 60
          ? "bearish"
          : "mixed";

    return {
      sentiment: isPositive ? "positive" : data.priceChangePercent < -1 ? "negative" : "neutral",
      whatsHappening: `${data.ticker} is ${isPositive ? "up" : "down"} ${Math.abs(data.priceChangePercent).toFixed(2)}% with ${sentimentDescription} social sentiment.`,
      whyItMatters:
        "Stock prices move based on supply and demand. When there's news, earnings, or sector rotation, it can shift the balance between buyers and sellers.",
      whatToWatch:
        "Monitor upcoming earnings dates, watch for sector trends, and pay attention to overall market direction. Individual stocks often follow their sector.",
    };
  },
};
