interface ComparisonTableProps {
  history: number[];
}

export default function ComparisonTable({
  history,
}: ComparisonTableProps) {
  if (history.length < 2) return null;

  return (
    <div className="mt-8 bg-white p-6 rounded-xl shadow-lg border">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        Property Comparison
      </h2>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-blue-600 text-white">
            <th className="p-3 text-left">Property</th>
            <th className="p-3 text-left">Predicted Price</th>
          </tr>
        </thead>

        <tbody>
          {history.map((price, index) => (
            <tr
              key={index}
              className="border-b hover:bg-gray-50"
            >
              <td className="p-3 font-semibold text-gray-900">
                Property {index + 1}
              </td>

              <td className="p-3 text-green-700 font-bold">
                ${price.toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}