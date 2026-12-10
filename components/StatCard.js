
export default function StatCard({
  title,
  value,
  icon: Icon,
  description,
  color = "blue",
}) {
  const colorStyles = {
    blue: "bg-blue-100 text-blue-700",
    purple: "bg-purple-100 text-purple-700",
    green: "bg-green-100 text-green-700",
    orange: "bg-orange-100 text-orange-700",
  };

  const selectedColor =
    colorStyles[color] || colorStyles.blue;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <div className={`rounded-xl p-3 ${selectedColor}`}>
          {Icon && <Icon size={22} />}
        </div>
      </div>

      <h2 className="mt-5 text-3xl font-bold text-slate-800">
        {value}
      </h2>

      <p className="mt-2 text-xs text-slate-500">
        {description}
      </p>

    </div>
  );
}
