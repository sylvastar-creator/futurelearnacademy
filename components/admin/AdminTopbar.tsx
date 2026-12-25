"use client";

export default function AdminTopbar() {
  return (
    <header className="bg-white border-b h-16 flex items-center justify-between px-6 shadow-sm">
      <div>
        <h1 className="text-2xl font-bold">
          Admin Dashboard
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="font-semibold">
            Administrator
          </p>

          <p className="text-sm text-gray-500">
            Future Learn Academy
          </p>
        </div>

        <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center text-white font-bold">
          A
        </div>
      </div>
    </header>
  );
}