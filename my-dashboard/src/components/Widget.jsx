import React from "react";

export default function Widget({ title, children }) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
      {title && <h3 className="text-sm font-semibold mb-2">{title}</h3>}
      <div>{children}</div>
    </div>
  );
}
