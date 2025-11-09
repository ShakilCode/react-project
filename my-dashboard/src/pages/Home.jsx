import React from "react";
import Widget from "../components/Widget";

export default function Home() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Home</h1>
      <Widget title="Welcome">
        <p>Welcome to the dashboard demo. Use the navbar to navigate.</p>
      </Widget>
    </div>
  );
}
