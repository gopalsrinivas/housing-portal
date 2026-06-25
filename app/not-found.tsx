export default function NotFound() {
  return (
    <div
      className="
        flex
        flex-col
        items-center
        justify-center
        min-h-[70vh]
      "
    >
      <h1 className="text-6xl font-bold text-blue-600">
        404
      </h1>

      <h2 className="text-2xl font-semibold mt-4">
        Page Not Found
      </h2>

      <p className="text-gray-600 mt-2">
        The page you are looking for does not exist.
      </p>

      <a
        href="/"
        className="
          mt-6
          bg-blue-600
          text-white
          px-6
          py-2
          rounded-lg
        "
      >
        Go Home
      </a>
    </div>
  );
}