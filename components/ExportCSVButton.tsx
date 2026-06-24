"use client";

interface Props {
  history: number[];
}

export default function ExportCSVButton({
  history,
}: Props) {
  const exportCSV = () => {
    const rows = [
      ["Property", "Predicted Price"],
      ...history.map((price, index) => [
        `Property ${index + 1}`,
        price,
      ]),
    ];

    const csvContent = rows
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob(
      [csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "property_predictions.csv";

    link.click();

    URL.revokeObjectURL(url);
  };

  if (history.length === 0) return null;

  return (
    <div className="mt-6">
      <button
        onClick={exportCSV}
        className="
          bg-green-600
          hover:bg-green-700
          text-white
          font-semibold
          px-6
          py-3
          rounded-lg
          shadow-md
          transition
        "
      >
        Export CSV
      </button>
    </div>
  );
}