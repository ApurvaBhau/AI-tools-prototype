import React, { useState } from "react";

function buildDescription(role, team, skills) {
  return `We are hiring a ${role} to join our ${team} team. The ideal person should be comfortable with ${skills} and able to work closely with hiring managers, teammates, and stakeholders. In this role, the candidate will take ownership of daily work, communicate clearly, and help the team deliver strong results.`;
}

function JobDescription() {
  const [role, setRole] = useState("");
  const [team, setTeam] = useState("");
  const [skills, setSkills] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setDescription(buildDescription(role, team, skills));
  };

  return (
    <section className="section">
      <div className="section-head">
        <div>
          <p className="eyebrow">Job Description</p>
          <h2>Create a role summary quickly</h2>
        </div>
      </div>

      <div className="detail-layout">
        <form className="detail-card tool-form" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Job title</span>
            <input
              type="text"
              value={role}
              onChange={(event) => setRole(event.target.value)}
              placeholder="Product Designer"
              required
            />
          </label>

          <label className="form-field">
            <span>Team</span>
            <input
              type="text"
              value={team}
              onChange={(event) => setTeam(event.target.value)}
              placeholder="Design"
              required
            />
          </label>

          <label className="form-field">
            <span>Main skills</span>
            <input
              type="text"
              value={skills}
              onChange={(event) => setSkills(event.target.value)}
              placeholder="Figma, UX research, design systems"
              required
            />
          </label>

          <button type="submit">Generate JD</button>
        </form>

        <div className="detail-card">
          <h3>Generated draft</h3>
          <p>
            {description ||
              "Enter the role details on the left to generate a simple job description draft."}
          </p>
        </div>
      </div>
    </section>
  );
}

export default JobDescription;
