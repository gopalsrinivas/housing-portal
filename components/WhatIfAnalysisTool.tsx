"use client";

import { useState } from "react";
import { runWhatIfAnalysis } from "@/services/marketApi";

export default function WhatIfAnalysisTool() {
  const [medianIncome, setMedianIncome] = useState("");
  const [houseAge, setHouseAge] = useState("");
  const [result, setResult] = useState<any>(null);

  const submit = async () => {
    const data = await runWhatIfAnalysis(
      Number(medianIncome),
      Number(houseAge)
    );

    setResult(data);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      
      <h2
        className="
          text-3xl
          font-extrabold
          text-gray-700
          mb-6
          border-b
          border-gray-200
          pb-3
        "
      >
        What-If Analysis
      </h2>

      <div className="grid md:grid-cols-2 gap-4">
        
        {/* Median Income */}
        <input
          type="number"
          placeholder="Median Income"
          value={medianIncome}
          onChange={(e) => setMedianIncome(e.target.value)}
          className="
            border
            p-3
            rounded
            text-gray-900
            placeholder-gray-500
            focus:outline-none
            focus:ring-2
            focus:ring-blue-400
          "
        />

        {/* House Age */}
        <input
          type="number"
          placeholder="House Age"
          value={houseAge}
          onChange={(e) => setHouseAge(e.target.value)}
          className="
            border
            p-3
            rounded
            text-gray-900
            placeholder-gray-500
            focus:outline-none
            focus:ring-2
            focus:ring-blue-400
          "
        />

      </div>

      <button
        onClick={submit}
        className="
          mt-4
          bg-blue-600
          text-white
          px-5
          py-3
          rounded-lg
          hover:bg-blue-700
          transition
        "
      >
        Run Analysis
      </button>

      {result && (
        <div className="mt-6">
          <h3 className="font-bold text-gray-700">
            Estimated Price
          </h3>

          <p className="text-3xl text-green-600 font-bold">
            $
            {result.estimatedPrice?.toLocaleString()}
          </p>
        </div>
      )}
    </div>
  );
}