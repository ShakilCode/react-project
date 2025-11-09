import React from "react";
import Widget from "../components/Widget";

export default function Profile() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Profile</h1>
      <Widget title="User Info">
        <p>Name: Jane Doe</p>
        <p>Role: Admin</p>
      </Widget>
    </div>
  );
}
