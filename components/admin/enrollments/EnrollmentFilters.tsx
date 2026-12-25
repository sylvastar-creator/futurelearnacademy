"use client";

interface Props {
  search: string;
  setSearch: (value: string) => void;

  status: string;
  setStatus: (value: string) => void;

  payment: string;
  setPayment: (value: string) => void;
}

export default function EnrollmentFilters({

  search,
  setSearch,

  status,
  setStatus,

  payment,
  setPayment,

}: Props) {

  return (

    <div className="bg-white rounded-xl shadow p-5">

      <div className="grid lg:grid-cols-3 gap-4">

        <input
          className="border rounded-lg p-3"
          placeholder="Search Student / Course"
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />

        <select
          className="border rounded-lg p-3"
          value={status}
          onChange={(e)=>setStatus(e.target.value)}
        >

          <option value="">All Status</option>

          <option>Active</option>

          <option>Completed</option>

          <option>Expired</option>

          <option>Cancelled</option>

        </select>

        <select
          className="border rounded-lg p-3"
          value={payment}
          onChange={(e)=>setPayment(e.target.value)}
        >

          <option value="">All Payments</option>

          <option>Paid</option>

          <option>Pending</option>

          <option>Refunded</option>

        </select>

      </div>

    </div>

  );

}