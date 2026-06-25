"use client";

interface Props {
  onRefresh: () => void;
}

export default function RefreshDashboardButton({
  onRefresh,
}: Props) {
  return (
    <button
      onClick={onRefresh}
      className="
        bg-blue-600
        hover:bg-blue-700
        text-white
        px-5
        py-2
        rounded-lg
        shadow
      "
    >
      Refresh Dashboard
    </button>
  );
}