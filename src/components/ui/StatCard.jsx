import Card from "./Card";

export default function StatCard({
  title,
  value,
  icon,
  valueColor = "text-text-dark",
}) {
  return (
    <Card>
      <div className="flex justify-between items-center">
        <h4 className="text-text-light text-sm font-medium">{title}</h4>
        {icon && <div className="text-text-light">{icon}</div>}
      </div>
      <p className={`text-3xl font-bold mt-2 ${valueColor}`}>{value}</p>
    </Card>
  );
}
