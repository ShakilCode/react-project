import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/analytics", label: "Analytics" },
  { to: "/settings", label: "Settings" },
  { to: "/profile", label: "Profile" },
];

export default function Navbar() {
  
  const [open, setOpen] = useState(true); // controls desktop collapse
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeClass = "bg-indigo-600 text-white";
  const inactiveClass = "text-gray-700 hover:bg-gray-100";

  return (
    <>
      {/* Sidebar for medium screens */}
      <aside
        className={`hidden md:flex md:flex-col md:shrink-0 border-r bg-white transition-all duration-200 ${
          open ? "md:w-64" : "md:w-16"
        }`}
      >
        <div className="flex items-center justify-between p-4">
          <div className="text-xl font-semibold">
            {/* show full title only when open */}
            {open ? "My Dashboard" : "MD"}
          </div>
        </div>

        <div className="flex-1 p-2 space-y-1">
          {links.map((l) => (
            <NavLink
              to={l.to}
              end
              key={l.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded ${isActive ? activeClass : inactiveClass}`
              }
            >
              {/* simple icon placeholder: first letter in a circle */}
              <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-sm font-medium">
                {l.label.charAt(0)}
              </div>
              {/* show label text only when sidebar open */}
              <span className={`text-sm truncate ${open ? "inline" : "hidden"}`}>
                {l.label}
              </span>
            </NavLink>
          ))}
        </div>

        <div className="p-4">
          <button
            onClick={() => setOpen(!open)}
            className="w-full py-2 rounded border flex items-center justify-center text-sm"
            aria-pressed={!open}
          >
            {open ? "Collapse" : "Expand"}
          </button>
        </div>
      </aside>

      {/* Topbar for small screens */}
      <header className="md:hidden w-full bg-white border-b">
        <div className="flex items-center justify-between p-3">
          <div className="font-semibold">My Dashboard</div>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="menu"
            className="text-xl"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>

        </div>

        {mobileOpen && (
          <nav className="p-2 border-t bg-gray-50">
            {links.map((l) => (
              <NavLink
                to={l.to}
                end
                key={l.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded mb-1 ${isActive ? activeClass : inactiveClass}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
