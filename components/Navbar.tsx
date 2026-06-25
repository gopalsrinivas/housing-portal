import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4">
      <div className="flex gap-6">
        <Link href="/" className="hover:underline">
          Home
        </Link>

        <Link href="/property-estimator" className="hover:underline">
          Property Estimator
        </Link>

        <Link href="/analytics" className="hover:underline">
          Analytics
        </Link>

        <Link
          href="/market-analysis"
          className="hover:underline"
        >
          Market Analysis
        </Link>
        
      </div>
    </nav>
  );
}