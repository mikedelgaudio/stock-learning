"use client";

import { useState } from "react";

export default function Home() {
  const [tickers, setTickers] = useState("");
  const [insights, setInsights] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Split input like "AAPL, TSLA, NVDA" into array
    const tickerList = tickers.split(",").map((t) => t.trim().toUpperCase());

    const res = await fetch("/api/sentiment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tickers: tickerList }),
    });

    const data = await res.json();
    setInsights(data);
    setLoading(false);
  };

  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-2">Stock Market Learning</h1>
      <p className="text-gray-600 mb-8">
        Learn why stocks move, not just what moved
      </p>

      <form onSubmit={handleSubmit} className="mb-8">
        <input
          type="text"
          value={tickers}
          onChange={(e) => setTickers(e.target.value)}
          placeholder="Enter stocks: AAPL, TSLA, NVDA"
          className="border p-3 rounded w-full mb-4"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
        >
          {loading ? "Loading..." : "Analyze"}
        </button>
      </form>

      <div className="space-y-4">
        {insights.map((insight) => (
          <div
            key={insight.ticker}
            className="border rounded-lg p-6 bg-white shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-bold">{insight.ticker}</h2>
              <span
                className={`text-3xl ${
                  insight.sentiment === "positive"
                    ? "😊"
                    : insight.sentiment === "negative"
                    ? "😟"
                    : "😐"
                }`}
              ></span>
            </div>

            <div className="space-y-2">
              <p className="text-gray-700">
                <strong>Whats happening:</strong> {insight.whatsHappening}
              </p>
              <p className="text-gray-700">
                <strong>Why this matters:</strong> {insight.whyItMatters}
              </p>
              <p className="text-gray-700">
                <strong>What to watch:</strong> {insight.whatToWatch}
              </p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
