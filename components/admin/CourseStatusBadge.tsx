"use client";

interface Props {
  status:
    | "Draft"
    | "Review"
    | "Approved"
    | "Published"
    | "Archived"
    | "Unpublished";
  size?: "sm" | "md" | "lg";
}

export default function CourseStatusBadge({
  status,
  size = "md",
}: Props) {
  const colors: Record<string, string> = {
    Draft: "bg-gray-500 text-white",
    Review: "bg-orange-500 text-white",
    Approved: "bg-blue-600 text-white",
    Published: "bg-green-600 text-white",
    Archived: "bg-red-600 text-white",
    Unpublished: "bg-black text-white",
  };

  const icons: Record<string, string> = {
    Draft: "📝",
    Review: "🟠",
    Approved: "✅",
    Published: "🚀",
    Archived: "📦",
    Unpublished: "⛔",
  };

  const sizes = {
    sm: "text-xs px-2 py-1",
    md: "text-sm px-3 py-1.5",
    lg: "text-base px-4 py-2",
  };

  return (
    <span
      className={`
        inline-flex
        items-center
        gap-2
        rounded-full
        font-semibold
        ${colors[status]}
        ${sizes[size]}
      `}
    >
      <span>{icons[status]}</span>

      <span>{status}</span>
    </span>
  );
}