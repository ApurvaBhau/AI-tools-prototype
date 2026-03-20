import React from "react";
import ToolCard from "./ToolCard";

const tools = [
  {
    title: "Resume Analyzer",
    text: "Check resume strength, missing keywords, and shortlist readiness.",
    path: "/tools/resume-analyzer",
    tag: "HR",
  },
  {
    title: "Job Description",
    text: "Create clean and role-specific job descriptions in a few steps.",
    path: "/tools/job-description",
    tag: "HR",
  },
  {
    title: "Interview Generator",
    text: "Prepare question sets and scorecard points before interviews.",
    path: "/tools/interview-generator",
    tag: "HR",
  },
  {
    title: "Email Writer",
    text: "Draft polite, clear, and useful emails for work and personal tasks.",
    path: "/tools/email-writer",
    tag: "Personal",
  },
];

function Services() {
  return (
    <section className="section">
      <div className="section-head">
        <div>
          <p className="eyebrow">Main tools</p>
          <h3>What the prototype can do</h3>
        </div>
      </div>

      <div className="tool-grid">
        {tools.map((tool) => (
          <ToolCard key={tool.path} {...tool} />
        ))}
      </div>
    </section>
  );
}

export default Services;
