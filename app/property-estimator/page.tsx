import PropertyForm from "@/components/PropertyForm";

export default function PropertyEstimatorPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold text-white-700 mb-8">
        Property Value Estimator
      </h1>

      <PropertyForm />
    </div>
  );
}