"use client";

import { useState } from "react";

interface HistoryTableProps {
  history: number[];
}

export default function HistoryTable({
  history,
}: HistoryTableProps) {
  const [sortOrder, setSortOrder] =
    useState("desc");

  if (history.length === 0) return null;

  const sortedHistory = [...history].sort(
    (a, b) =>
      sortOrder === "asc" ? a - b : b - a
  );

  return (
    <div className="mt-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800">
          Prediction History
        </h2>

        <select
          value={sortOrder}
          onChange={(e) =>
            setSortOrder(e.target.value)
          }
          className="
            border
            border-gray-300
            rounded-lg
            px-3
            py-2
            text-black
          "
        >
          <option value="desc">
            Highest First
          </option>

          <option value="asc">
            Lowest First
          </option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table
          className="
            w-full
            border
            border-gray-300
            bg-white
            rounded-lg
            shadow-md
          "
        >
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="border p-3">
                #
              </th>

              <th className="border p-3">
                Predicted Price
              </th>
            </tr>
          </thead>

          <tbody>
            {sortedHistory.map(
              (price, index) => (
                <tr
                  key={index}
                  className="
                    hover:bg-gray-100
                    transition
                  "
                >
                  <td className="border p-3 text-center text-black">
                    {index + 1}
                  </td>

                  <td className="border p-3 text-center font-semibold text-green-700">
                    $
                    {price.toLocaleString()}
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