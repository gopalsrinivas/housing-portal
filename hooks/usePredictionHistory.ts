"use client";

import { useEffect, useState } from "react";

export default function usePredictionHistory() {
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    const storedHistory =
      localStorage.getItem(
        "prediction-history"
      );

    if (storedHistory) {
      setHistory(
        JSON.parse(storedHistory)
      );
    }
  }, []);

  const addPrediction = (
    prediction: any
  ) => {
    const updatedHistory = [
      prediction,
      ...history,
    ];

    setHistory(updatedHistory);

    localStorage.setItem(
      "prediction-history",
      JSON.stringify(updatedHistory)
    );
  };

  const clearHistory = () => {
    setHistory([]);

    localStorage.removeItem(
      "prediction-history"
    );
  };

  return {
    history,
    addPrediction,
    clearHistory,
  };
}