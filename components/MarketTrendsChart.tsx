"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

interface Props {
  data: {
    January: number;
    February: number;
    March: number;
    April: number;
    May: number;
    June: number;
  };
}

export default function MarketTrendsChart({
  data,
}: Props) {
  const chartData = Object.entries(data).map(
    ([month, price]) => ({
      month,
      price,
    })
  );

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2
        className="
          text-3xl
          font-extrabold
          text-gray-800
          mb-6
          border-b
          border-gray-200
          pb-3
        "
      >
        Market Trends
      </h2>


      <ResponsiveContainer
        width="100%"
        height={400}
      >
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="price"
            stroke="#2563eb"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}