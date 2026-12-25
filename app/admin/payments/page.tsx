"use client";

import { useEffect, useMemo, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";

interface PaymentRow {
  id: string;
  studentId?: string;
  courseId?: string;
  enrollmentId?: string;
  amount?: number;
  discount?: number;
  tax?: number;
  totalAmount?: number;
  paymentMethod?: string;
  transactionId?: string;
  invoiceNo?: string;
  status?: string;
}

function formatCurrency(value: unknown) {
  const amount = Number(value || 0);
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number.isFinite(amount) ? amount : 0);
}

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState<PaymentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    let active = true;

    async function loadPayments() {
      try {
        const paymentQuery = query(
          collection(db, "payments"),
          orderBy("createdAt", "desc")
        );
        const snapshot = await getDocs(paymentQuery);
        const rows = snapshot.docs.map((item) => ({
          id: item.id,
          ...item.data(),
        })) as PaymentRow[];
        if (active) setPayments(rows);
      } catch (err) {
        console.error("Load payments failed:", err);
        if (active) setError("Unable to load payment records. Check database access and payment collection permissions.");
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadPayments();
    return () => { active = false; };
  }, []);

  const filteredPayments = useMemo(
    () => filter === "All"
      ? payments
      : payments.filter((payment) => (payment.status || "Pending").toLowerCase() === filter.toLowerCase()),
    [payments, filter]
  );

  const totalReceived = payments
    .filter((payment) => (payment.status || "").toLowerCase() === "paid")
    .reduce((sum, payment) => sum + Number(payment.totalAmount ?? payment.amount ?? 0), 0);

  const pendingCount = payments.filter(
    (payment) => (payment.status || "").toLowerCase() === "pending"
  ).length;

  return (
    <main className="space-y-7 p-6 md:p-8">
      <div>
        <h1 className="text-3xl font-bold">Payments</h1>
        <p className="mt-2 text-gray-500">Review course payment transactions and their status.</p>
      </div>

      <section className="grid gap-5 sm:grid-cols-3">
        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-sm text-gray-500">Total transactions</p>
          <p className="mt-2 text-3xl font-bold">{payments.length}</p>
        </div>
        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-sm text-gray-500">Payments received</p>
          <p className="mt-2 text-2xl font-bold">{formatCurrency(totalReceived)}</p>
        </div>
        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-sm text-gray-500">Pending transactions</p>
          <p className="mt-2 text-3xl font-bold">{pendingCount}</p>
        </div>
      </section>

      <section className="rounded-xl bg-white p-6 shadow">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">Transaction history</h2>
          <select value={filter} onChange={(event) => setFilter(event.target.value)}
            className="rounded-lg border px-3 py-2" aria-label="Filter payment status">
            <option>All</option>
            <option>Paid</option>
            <option>Pending</option>
            <option>Failed</option>
            <option>Refunded</option>
          </select>
        </div>

        {loading ? (
          <p className="py-8 text-gray-500">Loading payments...</p>
        ) : error ? (
          <p role="alert" className="rounded-lg bg-red-50 p-4 text-red-700">{error}</p>
        ) : filteredPayments.length === 0 ? (
          <p className="py-8 text-gray-500">No payment records found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="p-3">Invoice</th>
                  <th className="p-3">Student ID</th>
                  <th className="p-3">Course ID</th>
                  <th className="p-3">Method</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredPayments.map((payment) => (
                  <tr key={payment.id} className="border-t">
                    <td className="p-3">{payment.invoiceNo || payment.transactionId || payment.id}</td>
                    <td className="p-3">{payment.studentId || "—"}</td>
                    <td className="p-3">{payment.courseId || "—"}</td>
                    <td className="p-3">{payment.paymentMethod || "—"}</td>
                    <td className="p-3 font-medium">{formatCurrency(payment.totalAmount ?? payment.amount)}</td>
                    <td className="p-3">{payment.status || "Pending"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
