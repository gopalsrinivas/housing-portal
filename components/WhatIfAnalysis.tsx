"use client";

interface Props {
  predictedPrice: number | null;
}

export default function WhatIfAnalysis({
  predictedPrice,
}: Props) {
  if (!predictedPrice) return null;

  const increase10 =
    predictedPrice * 1.1;

  const increase20 =
    predictedPrice * 1.2;

  const decrease10 =
    predictedPrice * 0.9;

  return (
    <div className="mt-8 bg-white p-6 rounded-xl shadow-lg border">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        What-If Analysis
      </h2>

      <div className="grid md:grid-cols-3 gap-4">

        <div className="p-4 bg-green-100 rounded-lg">
          <h3 className="font-bold text-green-800">
            +10% Value
          </h3>

          <p className="text-xl font-semibold text-black">
            ${increase10.toLocaleString()}
          </p>
        </div>

        <div className="p-4 bg-blue-100 rounded-lg">
          <h3 className="font-bold text-blue-800">
            +20% Value
          </h3>

          <p className="text-xl font-semibold text-black">
            ${increase20.toLocaleString()}
          </p>
        </div>

        <div className="p-4 bg-red-100 rounded-lg">
          <h3 className="font-bold text-red-800">
            -10% Value
          </h3>

          <p className="text-xl font-semibold text-black">
            ${decrease10.toLocaleString()}
          </p>
        </div>

      </div>
    </div>
  );
}