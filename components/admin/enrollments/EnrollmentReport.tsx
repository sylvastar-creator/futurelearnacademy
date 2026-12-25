"use client";

interface ReportProps {
  total: number;
  active: number;
  completed: number;
  expired: number;
  revenue: number;
}

export default function EnrollmentReport({
  total,
  active,
  completed,
  expired,
  revenue,
}: ReportProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8">

      <h2 className="text-2xl font-bold mb-8">
        Enrollment Report
      </h2>

      <div className="grid grid-cols-5 gap-6">

        <ReportCard
          title="Total"
          value={total}
        />

        <ReportCard
          title="Active"
          value={active}
        />

        <ReportCard
          title="Completed"
          value={completed}
        />

        <ReportCard
          title="Expired"
          value={expired}
        />

        <ReportCard
          title="Revenue"
          value={`₹ ${revenue}`}
        />

      </div>

    </div>
  );
}

function ReportCard({
  title,
  value,
}: {
  title: string;
  value: any;
}) {
  return (
    <div className="border rounded-xl p-5 text-center">

      <div className="text-gray-500">

        {title}

      </div>

      <div className="text-3xl font-bold mt-3 text-cyan-700">

        {value}

      </div>

    </div>
  );
}