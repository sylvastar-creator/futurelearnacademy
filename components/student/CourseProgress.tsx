"use client";

interface Props {
  percentage: number;
}

export default function CourseProgress({
  percentage,
}: Props) {
  return (
    <div>

      <div className="flex justify-between mb-2">

        <span className="font-semibold">
          Progress
        </span>

        <span>
          {percentage}%
        </span>

      </div>

      <div className="w-full bg-gray-200 rounded-full h-4">

        <div
          className="bg-green-500 h-4 rounded-full"
          style={{
            width: `${percentage}%`,
          }}
        />

      </div>

    </div>
  );
}