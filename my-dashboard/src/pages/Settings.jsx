import React from "react";
import Widget from "../components/Widget";

export default function Settings() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Settings</h1>
      <Widget title="Profile Settings">
        <p>Change email, password, and preferences here (demo).</p>
      </Widget>
    </div>
  );
}
