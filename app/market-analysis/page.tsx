"use client";

import { useState } from "react";
import useMarketData from "@/hooks/useMarketData";

import MarketSegmentsChart from "@/components/MarketSegmentsChart";
import MarketTrendsChart from "@/components/MarketTrendsChart";
import WhatIfAnalysisTool from "@/components/WhatIfAnalysisTool";
import MarketSegmentFilter from "@/components/MarketSegmentFilter";
import MarketDataTable from "@/components/MarketDataTable";
import ExportMarketCsvButton from "@/components/ExportMarketCsvButton";
import ExportMarketPdfButton from "@/components/ExportMarketPdfButton";
import RefreshDashboardButton from "@/components/RefreshDashboardButton";
import DashboardSkeleton from "@/components/DashboardSkeleton";

export default function MarketAnalysisPage() {
  const {
    summary,
    segments,
    trends,
    loading,
    error,
  } = useMarketData();

  const [
    selectedSegment,
    setSelectedSegment,
  ] = useState("All");

  if (loading) {
    return <DashboardSkeleton />;
  }

  if (error) {
    return (
      <h2 className="text-red-600 text-xl font-semibold">
        {error}
      </h2>
    );
  }

  const refreshDashboard = () => {
    window.location.reload();
  };

  const filteredSegments =
    segments &&
    (
      selectedSegment === "All"
        ? segments
        : {
            [selectedSegment]:
              segments[selectedSegment],
          }
    );

  return (
    <div className="space-y-10">

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <h1
          className="
            text-5xl
            font-extrabold
            text-white
            tracking-tight
          "
        >
          Market Analysis Dashboard
        </h1>

        <RefreshDashboardButton
          onRefresh={refreshDashboard}
        />

      </div>

      <MarketSegmentFilter
        selectedSegment={
          selectedSegment
        }
        setSelectedSegment={
          setSelectedSegment
        }
      />

      <div className="grid md:grid-cols-4 gap-6">

        <div
          className="
            bg-white
            p-6
            rounded-2xl
            shadow-lg
            hover:shadow-2xl
            transition-all
            duration-300
            border
            border-gray-100
          "
        >
          <h3
            className="
              text-gray-500
              text-sm
              font-semibold
              uppercase
            "
          >
            Total Properties
          </h3>

          <p
            className="
              text-4xl
              font-extrabold
              text-blue-600
              mt-2
            "
          >
            {summary.totalProperties}
          </p>
        </div>

        <div
          className="
            bg-white
            p-6
            rounded-2xl
            shadow-lg
            hover:shadow-2xl
            transition-all
            duration-300
            border
            border-gray-100
          "
        >
          <h3
            className="
              text-gray-500
              text-sm
              font-semibold
              uppercase
            "
          >
            Average Price
          </h3>

          <p
            className="
              text-4xl
              font-extrabold
              text-green-600
              mt-2
            "
          >
            ${summary.averagePrice}
          </p>
        </div>

        <div
          className="
            bg-white
            p-6
            rounded-2xl
            shadow-lg
            hover:shadow-2xl
            transition-all
            duration-300
            border
            border-gray-100
          "
        >
          <h3
            className="
              text-gray-500
              text-sm
              font-semibold
              uppercase
            "
          >
            Min Price
          </h3>

          <p
            className="
              text-4xl
              font-extrabold
              text-orange-600
              mt-2
            "
          >
            ${summary.minimumPrice}
          </p>
        </div>

        <div
          className="
            bg-white
            p-6
            rounded-2xl
            shadow-lg
            hover:shadow-2xl
            transition-all
            duration-300
            border
            border-gray-100
          "
        >
          <h3
            className="
              text-gray-500
              text-sm
              font-semibold
              uppercase
            "
          >
            Max Price
          </h3>

          <p
            className="
              text-4xl
              font-extrabold
              text-purple-600
              mt-2
            "
          >
            ${summary.maximumPrice}
          </p>
        </div>

      </div>

      {filteredSegments && (
        <MarketSegmentsChart
          data={filteredSegments}
        />
      )}

      {trends && (
        <MarketTrendsChart
          data={trends}
        />
      )}

      {filteredSegments && (
        <MarketDataTable
          data={filteredSegments}
        />
      )}

      <div className="flex flex-wrap gap-4">

        <ExportMarketCsvButton />

        <ExportMarketPdfButton
          summary={summary}
          segments={filteredSegments}
        />

      </div>

      <WhatIfAnalysisTool />

    </div>
  );
}