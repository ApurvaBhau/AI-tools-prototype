import React from "react";
import { getStoredUser } from "../utils/auth";
import ToolCard from "../components/ToolCard";

const dashboardTools = [
  {
    title: "Resume Analyzer",
    text: "Review candidate resumes and highlight missing skills.",
    path: "/tools/resume-analyzer",
    tag: "HR",
  },
  {
    title: "Job Description",
    text: "Draft job descriptions for new openings and hiring campaigns.",
    path: "/tools/job-description",
    tag: "HR",
  },
  {
    title: "Interview Generator",
    text: "Create interview questions based on role, level, and focus area.",
    path: "/tools/interview-generator",
    tag: "HR",
  },
  {
    title: "Email Writer",
    text: "Write hiring emails, follow-ups, and day-to-day messages.",
    path: "/tools/email-writer",
    tag: "Personal",
  },
];

function Dashboard() {
  const user = getStoredUser();

  return (
    <section className="section">
      <div className="section-head">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h2>Welcome back{user ? `, ${user.name}` : ""}</h2>
          <p className="detail-text">
            Open a tool below. Each one has its own working page with sample
            inputs and generated output.
          </p>
        </div>
      </div>

      <div className="split-grid">
        <article className="info-card">
          <span className="pill">Company view</span>
          <h4>HR department workflow</h4>
          <p>
            Review resumes, write clear job descriptions, and prepare better
            interviews from one workspace.
          </p>
        </article>

        <article className="info-card">
          <span className="pill">Personal view</span>
          <h4>Everyday professional support</h4>
          <p>
            Draft emails and use the platform as a personal project for
            productivity and communication help.
          </p>
        </article>
      </div>

      <div className="tool-grid dashboard-grid">
        {dashboardTools.map((tool) => (
          <ToolCard key={tool.path} {...tool} />
        ))}
      </div>
    </section>
  );
}

export default Dashboard;
