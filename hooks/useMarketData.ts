"use client";

import { useEffect, useState } from "react";

import {
  getMarketSummary,
  getMarketSegments,
  getMarketTrends,
} from "@/services/marketApi";

export default function useMarketData() {

  const [summary, setSummary] =
    useState<any>(null);

  const [segments, setSegments] =
    useState<any>(null);

  const [trends, setTrends] =
    useState<any>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const loadData = async () => {
    try {

      setLoading(true);

      const [
        summaryData,
        segmentData,
        trendData,
      ] = await Promise.all([
        getMarketSummary(),
        getMarketSegments(),
        getMarketTrends(),
      ]);

      setSummary(summaryData);
      setSegments(segmentData);
      setTrends(trendData);

    } catch (err) {

      console.error(err);

      setError(
        "Failed to load market data"
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return {
    summary,
    segments,
    trends,
    loading,
    error,
    reload: loadData,
  };
}