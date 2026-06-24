export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="bg-white p-8 rounded-xl shadow-lg text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-blue-600 mx-auto"></div>

        <h2 className="mt-4 text-xl font-semibold text-gray-800">
          Loading...
        </h2>

        <p className="text-gray-500 mt-2">
          Please wait while we load the data.
        </p>
      </div>
    </div>
  );
}