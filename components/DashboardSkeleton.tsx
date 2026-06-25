export default function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">

      <div className="h-10 bg-gray-200 rounded w-72" />

      <div className="grid md:grid-cols-4 gap-4">

        <div className="h-28 bg-gray-200 rounded-xl" />
        <div className="h-28 bg-gray-200 rounded-xl" />
        <div className="h-28 bg-gray-200 rounded-xl" />
        <div className="h-28 bg-gray-200 rounded-xl" />

      </div>

      <div className="h-96 bg-gray-200 rounded-xl" />

      <div className="h-96 bg-gray-200 rounded-xl" />

    </div>
  );
}