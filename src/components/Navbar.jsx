import React from "react";
import { getStoredUser, logoutUser } from "../utils/auth";
import { navigateTo } from "../utils/router";

const publicLinks = [
  { label: "Home", path: "/" },
  { label: "Login", path: "/login" },
  { label: "Signup", path: "/signup" },
];

const dashboardLinks = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Resume Analyzer", path: "/tools/resume-analyzer" },
  { label: "Job Description", path: "/tools/job-description" },
  { label: "Interview Generator", path: "/tools/interview-generator" },
  { label: "Email Writer", path: "/tools/email-writer" },
];

function Navbar({ isDashboard = false }) {
  const user = getStoredUser();
  const links = isDashboard ? dashboardLinks : publicLinks;

  const handleLogout = () => {
    logoutUser();
    navigateTo("/");
  };

  return (
    <header className="topbar">
      <div>
        <p className="brand-tag">AI tools prototype</p>
        <h1 className="brand-name">MindSuite AI</h1>
      </div>

      <nav className="nav">
        {links.map((item) => (
          <button
            key={item.path}
            className="nav-link"
            onClick={() => navigateTo(item.path)}
          >
            {item.label}
          </button>
        ))}

        {user && (
          <button className="nav-link strong-link" onClick={handleLogout}>
            Logout
          </button>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
