const stats = [
  {
    title: "Students",
    value: "1,245",
    color: "bg-blue-500",
  },
  {
    title: "Courses",
    value: "18",
    color: "bg-green-500",
  },
  {
    title: "Revenue",
    value: "₹1,24,500",
    color: "bg-purple-500",
  },
  {
    title: "Internships",
    value: "312",
    color: "bg-orange-500",
  },
];

export default function DashboardCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {stats.map((card) => (
        <div
          key={card.title}
          className="bg-white rounded-xl shadow p-6"
        >
          <div
            className={`w-12 h-12 rounded-lg ${card.color} mb-4`}
          />

          <h2 className="text-gray-500">{card.title}</h2>

          <p className="text-3xl font-bold mt-2">
            {card.value}
          </p>
        </div>
      ))}
    </div>
  );
}