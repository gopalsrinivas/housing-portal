"use client";

interface Props {
  history: number[];
}

export default function SummaryCards({
  history,
}: Props) {
  if (history.length === 0) return null;

  const highest = Math.max(...history);
  const lowest = Math.min(...history);

  const average =
    history.reduce((sum, value) => sum + value, 0) /
    history.length;

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Summary Statistics
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Total Predictions */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 shadow">
          <h3 className="text-gray-600 font-medium">
            Total Predictions
          </h3>

          <p className="text-3xl font-bold text-blue-700 mt-2">
            {history.length}
          </p>
        </div>

        {/* Highest */}
        <div className="bg-green-50 border border-green-200 rounded-xl p-5 shadow">
          <h3 className="text-gray-600 font-medium">
            Highest Price
          </h3>

          <p className="text-2xl font-bold text-green-700 mt-2">
            ${highest.toLocaleString()}
          </p>
        </div>

        {/* Lowest */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-5 shadow">
          <h3 className="text-gray-600 font-medium">
            Lowest Price
          </h3>

          <p className="text-2xl font-bold text-red-700 mt-2">
            ${lowest.toLocaleString()}
          </p>
        </div>

        {/* Average */}
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-5 shadow">
          <h3 className="text-gray-600 font-medium">
            Average Price
          </h3>

          <p className="text-2xl font-bold text-purple-700 mt-2">
            ${average.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}