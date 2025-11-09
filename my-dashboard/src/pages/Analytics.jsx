import React from "react";
import Widget from "../components/Widget";

export default function Analytics() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Analytics</h1>
      <Widget title="Traffic Sources">
        <p>Static analytics content for demo purposes.</p>
      </Widget>
      <Widget title="Conversion">
        <p>Conversion metrics placeholder.</p>
      </Widget>
    </div>
  );
}
