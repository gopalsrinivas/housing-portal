interface Props {
  price: number;
}

export default function PredictionResult({ price }: Props) {
  return (
    <div className="mt-6 bg-green-50 border border-green-300 rounded-xl shadow-md p-6">
      <h2 className="text-2xl font-bold text-green-700">
        Prediction Result
      </h2>

      <p className="mt-3 text-lg text-gray-700">
        Estimated Property Price
      </p>

      <p className="text-4xl font-bold text-green-800 mt-2">
        ${price.toLocaleString()}
      </p>
    </div>
  );
}