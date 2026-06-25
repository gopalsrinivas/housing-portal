"use client";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

interface Props {
  summary: any;
  segments: any;
}

export default function ExportMarketPdfButton({
  summary,
  segments,
}: Props) {

  const exportPdf = () => {

    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text(
      "Housing Market Analysis Report",
      14,
      20
    );

    doc.setFontSize(12);

    doc.text(
      `Total Properties: ${summary.totalProperties}`,
      14,
      35
    );

    doc.text(
      `Average Price: $${summary.averagePrice}`,
      14,
      45
    );

    doc.text(
      `Minimum Price: $${summary.minimumPrice}`,
      14,
      55
    );

    doc.text(
      `Maximum Price: $${summary.maximumPrice}`,
      14,
      65
    );

    autoTable(doc, {
      startY: 80,
      head: [["Segment", "Count"]],
      body: [
        ["Luxury", segments.Luxury || 0],
        ["Premium", segments.Premium || 0],
        ["Standard", segments.Standard || 0],
      ],
    });

    doc.save(
      "market-analysis-report.pdf"
    );
  };

  return (
    <button
      onClick={exportPdf}
      className="
        bg-red-600
        hover:bg-red-700
        text-white
        px-6
        py-3
        rounded-lg
        shadow-md
      "
    >
      Download PDF
    </button>
  );
}