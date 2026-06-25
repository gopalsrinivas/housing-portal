"use client";

import { useEffect, useState } from "react";
import { getModelInfo } from "@/services/analyticsApi";

export default function AnalyticsPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getModelInfo();
        setData(result);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  if (!data) {
    return (
      <div className="text-center text-xl">
        Loading Analytics...
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-4xl font-bold text-white-700 mb-8">
        Analytics Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white shadow-lg rounded-xl p-6 border">
          <h3 className="text-gray-500">R² Score</h3>
          <p className="text-3xl font-bold text-green-600">
            {data.r2_score.toFixed(4)}
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 border">
          <h3 className="text-gray-500">MSE</h3>
          <p className="text-2xl font-bold text-red-600">
            {data.mse.toFixed(2)}
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 border">
          <h3 className="text-gray-500">Features</h3>
          <p className="text-3xl font-bold text-blue-600">
            {data.feature_count}
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 border">
          <h3 className="text-gray-500">Intercept</h3>
          <p className="text-xl font-bold text-purple-600">
            {data.intercept.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="mt-10 bg-white shadow-lg rounded-xl p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-500">
          Feature Coefficients
        </h2>

        <table className="w-full">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="p-3 text-left">
                Feature
              </th>
              <th className="p-3 text-left">
                Coefficient
              </th>
            </tr>
          </thead>

          <tbody>
            {data.coefficients.map(
              (value: number, index: number) => (
                <tr
                  key={index}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="p-3 text-gray-500">
                    Feature {index + 1}
                  </td>

                  <td className="p-3 text-gray-700 font-semibold">
                    {value.toFixed(2)}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}