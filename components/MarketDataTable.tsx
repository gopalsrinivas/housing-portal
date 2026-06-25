"use client";

import { useMemo, useState } from "react";

interface Props {
  data: Record<string, number>;
}

export default function MarketDataTable({
  data,
}: Props) {

  const [search, setSearch] =
    useState("");

  const [sortOrder, setSortOrder] =
    useState("desc");

  const rows = useMemo(() => {

    const filtered =
      Object.entries(data).filter(
        ([segment]) =>
          segment
            .toLowerCase()
            .includes(
              search.toLowerCase()
            )
      );

    return filtered.sort(
      (a, b) =>
        sortOrder === "asc"
          ? a[1] - b[1]
          : b[1] - a[1]
    );

  }, [data, search, sortOrder]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">

      <div className="flex flex-col md:flex-row justify-between gap-4 mb-5">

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
          Market Segment Data
        </h2>

        <div className="flex gap-3">

          <input
            type="text"
            placeholder="Search Segment..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="
              border
              rounded-lg
              px-3
              py-2
            "
          />

          <select
            value={sortOrder}
            onChange={(e) =>
              setSortOrder(
                e.target.value
              )
            }
            className="
              border
              rounded-lg
              px-3
              py-2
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

      </div>

      <div className="overflow-x-auto">

        <table className="w-full border-collapse">

          <thead>
            <tr className="bg-blue-600 text-white">

              <th className="p-3 text-left">
                Segment
              </th>

              <th className="p-3 text-left">
                Property Count
              </th>

            </tr>
          </thead>

          <tbody>
              {rows.map(
                ([segment, count]) => (
                  <tr
                    key={segment}
                    className="
                      border-b
                      hover:bg-blue-50
                      transition-colors
                    "
                  >
                    <td
                      className="
                        p-4
                        text-gray-900
                        font-medium
                      "
                    >
                      {segment}
                    </td>

                    <td
                      className="
                        p-4
                        text-gray-900
                        font-bold
                      "
                    >
                      {count}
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