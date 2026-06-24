"use client";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

interface Props {
  history: number[];
}

export default function ExportPDFButton({
  history,
}: Props) {
  const exportPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text(
      "Property Prediction Report",
      14,
      20
    );

    const rows = history.map(
      (price, index) => [
        `Property ${index + 1}`,
        `$${price.toLocaleString()}`,
      ]
    );

    autoTable(doc, {
      startY: 30,
      head: [["Property", "Predicted Price"]],
      body: rows,
    });

    doc.save("property-report.pdf");
  };

  return (
    <button
      onClick={exportPDF}
      disabled={history.length === 0}
      className="
        mt-4
        bg-red-600
        hover:bg-red-700
        text-white
        px-4
        py-2
        rounded-lg
        disabled:bg-gray-400
      "
    >
      Export PDF
    </button>
  );
}