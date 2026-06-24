"use client";

import { useState } from "react";
import { predictPrice } from "@/services/propertyApi";

export default function usePrediction() {
  const [predictedPrice, setPredictedPrice] =
    useState<number | null>(null);

  const [history, setHistory] = useState<number[]>([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const getPrediction = async (data: any) => {
    try {
      setLoading(true);
      setError("");

      const result = await predictPrice(data);

      setPredictedPrice(result.predicted_price);

      setHistory((prev) => [
        ...prev,
        result.predicted_price,
      ]);
    } catch (err) {
      console.error(err);

      setError(
        "Unable to connect to prediction service."
      );
    } finally {
      setLoading(false);
    }
  };

  return {
    predictedPrice,
    history,
    loading,
    error,
    getPrediction,
  };
}