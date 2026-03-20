import React from "react";
import Navbar from "../components/Navbar";

function DashboardLayout({ children }) {
  return (
    <div className="app-shell">
      <Navbar isDashboard />
      <main className="dashboard-shell">{children}</main>
    </div>
  );
}

export default DashboardLayout;
