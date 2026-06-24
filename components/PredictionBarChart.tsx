"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

interface Props {
  history: number[];
}

export default function PredictionBarChart({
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
        Prediction Comparison
      </h2>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="price"
            fill="#2563eb"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}