"use client";

interface EnrollmentCardProps {
  title: string;
  value: number | string;
  icon?: React.ReactNode;
  color?: string;
}

export default function EnrollmentCard({
  title,
  value,
  icon,
  color = "bg-cyan-600",
}: EnrollmentCardProps) {
  return (
    <div className={`${color} rounded-xl shadow-lg p-6 text-white`}>
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm opacity-80">{title}</p>
          <h2 className="text-3xl font-bold mt-2">{value}</h2>
        </div>

        {icon && (
          <div className="text-4xl opacity-80">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}