"use client";

interface Props {
  selectedSegment: string;
  setSelectedSegment: (
    value: string
  ) => void;
}

export default function MarketSegmentFilter({
  selectedSegment,
  setSelectedSegment,
}: Props) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-lg">
      <h2 className="text-xl font-bold mb-4 text-black">
        Filter Market Segment
      </h2>

      <select
        value={selectedSegment}
        onChange={(e) =>
          setSelectedSegment(
            e.target.value
          )
        }
        className="
          w-full
          border
          border-gray-300
          rounded-lg
          p-3
          text-black
        "
      >
        <option value="All">
          All Segments
        </option>

        <option value="Luxury">
          Luxury
        </option>

        <option value="Premium">
          Premium
        </option>

        <option value="Standard">
          Standard
        </option>
      </select>
    </div>
  );
}