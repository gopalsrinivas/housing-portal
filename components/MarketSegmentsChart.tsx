"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface Props {
  data: {
    [key: string]: number;
  };
}

export default function MarketSegmentsChart({
  data,
}: Props) {
  const chartData =
    Object.entries(data).map(
      ([name, value]) => ({
        name,
        value,
      })
    );

  const COLORS = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#8884D8",
  ];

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
        Market Segments
      </h2>

      <ResponsiveContainer
        width="100%"
        height={400}
      >
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            outerRadius={120}
            dataKey="value"
            label
          >
            {chartData.map(
              (_, index) => (
                <Cell
                  key={index}
                  fill={
                    COLORS[
                      index %
                        COLORS.length
                    ]
                  }
                />
              )
            )}
          </Pie>

          <Tooltip />

          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}