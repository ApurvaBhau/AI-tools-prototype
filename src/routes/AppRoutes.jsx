import React, { useEffect, useMemo, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import ProtectedRoute from "../components/ProtectedRoute";
import Home from "../pages/Home";
import Dashboard from "../pages/Dashboard";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import ResumeAnalyzer from "../pages/tools/ResumeAnalyzer";
import JobDescription from "../pages/tools/JobDescription";
import InterviewGenerator from "../pages/tools/InterviewGenerator";
import EmailWriter from "../pages/tools/EmailWriter";
import { getCurrentPath, navigateTo } from "../utils/router";

function AppRoutes() {
  const [path, setPath] = useState(getCurrentPath());

  useEffect(() => {
    const handleHashChange = () => {
      setPath(getCurrentPath());
      window.scrollTo(0, 0);
    };

    if (!window.location.hash) {
      window.location.hash = "/";
    }

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const page = useMemo(() => {
    if (path === "/") {
      return {
        layout: "main",
        element: <Home />,
      };
    }

    if (path === "/login") {
      return {
        layout: "main",
        element: <Login />,
      };
    }

    if (path === "/signup") {
      return {
        layout: "main",
        element: <Signup />,
      };
    }

    if (path === "/dashboard") {
      return {
        layout: "dashboard",
        element: (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        ),
      };
    }

    if (path === "/tools/resume-analyzer") {
      return {
        layout: "dashboard",
        element: (
          <ProtectedRoute>
            <ResumeAnalyzer />
          </ProtectedRoute>
        ),
      };
    }

    if (path === "/tools/job-description") {
      return {
        layout: "dashboard",
        element: (
          <ProtectedRoute>
            <JobDescription />
          </ProtectedRoute>
        ),
      };
    }

    if (path === "/tools/interview-generator") {
      return {
        layout: "dashboard",
        element: (
          <ProtectedRoute>
            <InterviewGenerator />
          </ProtectedRoute>
        ),
      };
    }

    if (path === "/tools/email-writer") {
      return {
        layout: "dashboard",
        element: (
          <ProtectedRoute>
            <EmailWriter />
          </ProtectedRoute>
        ),
      };
    }

    return {
      layout: "main",
      element: (
        <section className="section not-found">
          <p className="eyebrow">Missing page</p>
          <h2>Page not found</h2>
          <p>This route is not part of the current prototype.</p>
          <button onClick={() => navigateTo("/")}>Back to home</button>
        </section>
      ),
    };
  }, [path]);

  if (page.layout === "dashboard") {
    return <DashboardLayout>{page.element}</DashboardLayout>;
  }

  return <MainLayout>{page.element}</MainLayout>;
}

export default AppRoutes;
