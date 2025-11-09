import React from "react";
import Widget from "../components/Widget";
import MetricCard from "../components/MetricCard";

export default function Dashboard() {
  const metrics = [
    { label: "Total Users", value: "1,245", variant: "indigo" },
    { label: "Sales", value: "$50,000", variant: "green" },
    { label: "Active Sessions", value: "312", variant: "yellow" },
    { label: "Errors", value: "12", variant: "red" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {metrics.map((m) => (
          <MetricCard key={m.label} label={m.label} value={m.value} variant={m.variant} />
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Widget title="Recent Activity">
          <ul className="text-sm">
            <li>User A signed up</li>
            <li>Order #1024 placed</li>
            <li>Backup completed</li>
          </ul>
        </Widget>

        <Widget title="Charts (placeholder)">
          <div className="h-48 flex items-center justify-center text-gray-400">
            Chart placeholder
          </div>
        </Widget>
      </div>
    </div>
  );
}
