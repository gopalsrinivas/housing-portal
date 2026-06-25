"use client";

import { downloadMarketCsv }
from "@/services/marketApi";

export default function ExportMarketCsvButton() {

  const handleDownload = async () => {
    try {
      await downloadMarketCsv();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <button
      onClick={handleDownload}
      className="
        bg-green-600
        hover:bg-green-700
        text-white
        px-6
        py-3
        rounded-lg
        shadow-md
      "
    >
      Download CSV
    </button>
  );
}