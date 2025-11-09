import React from "react";

export default function MetricCard({ label, value, icon, variant = "indigo" }) {
  const colorClass = {
    indigo: "border-indigo-100",
    green: "border-green-100",
    red: "border-red-100",
    yellow: "border-yellow-100",
  }[variant] || "border-gray-100";

  return (
    <div className={`p-4 border rounded-lg ${colorClass} bg-white animate-fadeIn hover:animate-pulseGrow cursor-pointer`}>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs text-gray-500">{label}</div>
          <div className="text-2xl font-bold">{value}</div>
        </div>
        {icon && <div className="w-10 h-10 flex items-center justify-center">{icon}</div>}
      </div>
    </div>
  );
}
