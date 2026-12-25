
"use client";

import { useEffect, useState } from "react";

import { getEnrollments } from "@/lib/firestore/enrollmentService";

interface Stats {
  total: number;
  active: number;
  completed: number;
  pending: number;
  revenue: number;
}

export default function EnrollmentStatistics() {
  const [stats, setStats] = useState<Stats>({
    total: 0,
    active: 0,
    completed: 0,
    pending: 0,
    revenue: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadStatistics() {
      try {
        const enrollments = await getEnrollments();

        setStats({
          total: enrollments.length,
          active: enrollments.filter(
            (item: any) => item.status === "Active"
          ).length,
          completed: enrollments.filter(
            (item: any) => item.status === "Completed"
          ).length,
          pending: enrollments.filter(
            (item: any) => item.paymentStatus === "Pending"
          ).length,
          revenue: enrollments
            .filter((item: any) => item.paymentStatus === "Paid")
            .reduce(
              (sum: number, item: any) =>
                sum + Number(item.amountPaid || 0),
              0
            ),
        });
      } catch (err) {
        console.error("Enrollment statistics error:", err);
        setError("Unable to load enrollment statistics.");
      } finally {
        setLoading(false);
      }
    }

    loadStatistics();
  }, []);

  const cards = [
    {
      title: "Total Enrollments",
      value: stats.total.toLocaleString("en-IN"),
      color: "border-cyan-500",
    },
    {
      title: "Active Enrollments",
      value: stats.active.toLocaleString("en-IN"),
      color: "border-green-500",
    },
    {
      title: "Completed Courses",
      value: stats.completed.toLocaleString("en-IN"),
      color: "border-blue-500",
    },
    {
      title: "Pending Payments",
      value: stats.pending.toLocaleString("en-IN"),
      color: "border-yellow-500",
    },
    {
      title: "Collected Revenue",
      value: `₹${stats.revenue.toLocaleString("en-IN")}`,
      color: "border-purple-500",
    },
  ];

  if (loading) {
    return <div className="p-5">Loading enrollment statistics...</div>;
  }

  if (error) {
    return (
      <div className="p-5 text-red-600 bg-red-50 rounded-lg">
        {error}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className={`bg-white rounded-xl shadow p-5 border-l-4 ${card.color}`}
        >
          <p className="text-sm text-gray-500">
            {card.title}
          </p>

          <h3 className="text-2xl font-bold text-gray-800 mt-2">
            {card.value}
          </h3>
        </div>
      ))}
    </div>
  );
}
