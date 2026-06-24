"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface Props {
  history: number[];
}

export default function PredictionChart({
  history,
}: Props) {
  if (history.length === 0) return null;

  const data = history.map((price, index) => ({
    name: `P${index + 1}`,
    price,
  }));

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-4">
        Prediction Trend
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="price"
            stroke="#2563eb"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}